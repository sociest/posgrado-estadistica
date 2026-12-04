<?php

namespace App\Http\Controllers;

use App\Models\EdicionPrograma;
use App\Models\MallaCurricular;
use App\Models\ProgramaPostgrado;
use Illuminate\Database\QueryException;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Validator;
use Illuminate\Validation\Rule;

class EdicionProgramaController extends Controller
{
    // ========================================
    // LISTAR CONVOCATORIAS PUBLICAS
    // ========================================

    public function listarConvocatorias()
    {
        $convocatorias = EdicionPrograma::with([
            'programa',
        ])
            ->where('estado', 'Abierta')
            ->whereHas('programa', function ($consulta) {
                $consulta->where('activo', true);
            })
            ->orderBy('fecha_inicio', 'asc')
            ->get();

        return response()->json([
            'success' => true,
            'data' => $convocatorias,
        ], 200);
    }

    // ========================================
    // LISTAR TODAS LAS EDICIONES
    // ========================================

    public function listarEdiciones()
    {
        $ediciones = EdicionPrograma::with([
            'programa',
            'malla',
            'docentes',
        ])
            ->orderBy('id_edicion', 'asc')
            ->get();

        return response()->json([
            'success' => true,
            'data' => $ediciones,
        ], 200);
    }

    // ========================================
    // OBTENER EDICION POR ID
    // ========================================

    public function obtenerEdicion(int $id)
    {
        $edicion = EdicionPrograma::with([
            'programa.maestria',
            'programa.diplomado',
            'malla.modulos.materias.materia',
            'malla.materiasDiplomado.materia',
            'docentes',
            'defensas',
        ])->find($id);

        if (! $edicion) {
            return response()->json([
                'success' => false,
                'message' => 'Edición no encontrada',
            ], 404);
        }

        return response()->json([
            'success' => true,
            'data' => $edicion,
        ], 200);
    }

    // ========================================
    // LISTAR EDICIONES DE UN PROGRAMA
    // ========================================

    public function listarEdicionesPorPrograma(int $id)
    {
        $programa = ProgramaPostgrado::find($id);

        if (! $programa) {
            return response()->json([
                'success' => false,
                'message' => 'Programa no encontrado',
            ], 404);
        }

        $ediciones = $programa->ediciones()
            ->with([
                'malla',
                'docentes',
            ])
            ->orderBy('id_edicion', 'asc')
            ->get();

        return response()->json([
            'success' => true,
            'data' => $ediciones,
        ], 200);
    }

    // ========================================
    // CREAR UNA EDICION
    // ========================================

    public function crearEdicion(Request $request)
    {
        $datos = $request->validate([
            // Nombre de la edicion
            'nombre_edicion' => [
                'required',
                'string',
                'max:100',
                'filled',
            ],

            'fecha_inicio' => [
                'nullable',
                'date_format:Y-m-d',
            ],

            'fecha_fin' => [
                'nullable',
                'date_format:Y-m-d',
                'after_or_equal:fecha_inicio',
            ],

            'duracion' => [
                'nullable',
                'string',
                'max:100',
            ],

            'horario' => [
                'nullable',
                'string',
                'max:150',
            ],

            'modalidad_estudio' => ['nullable', 'string', Rule::in(['Virtual', 'Virtualidad', 'Presencial', 'Semipresencial'])],

            'descripcion' => [
                'nullable',
                'string',
            ],

            'modalidad_titulacion' => [
                'nullable',
                'string',
            ],

            'requisitos' => [
                'nullable',
                'string',
            ],

            'convocatoria' => [
                'nullable',
                'string',
            ],

            'formulario' => [
                'nullable',
                'string',
            ],

            'banner' => ['nullable', 'url:http,https', 'max:2048'],
            'folleto' => ['nullable', 'url:http,https', 'max:2048'],

            'estado' => [
                'sometimes',
                'required',
                Rule::in([
                    'En Proceso',
                    'Abierta',
                    'En Curso',
                    'Concluida',
                    'Cancelada',
                ]),
            ],

            'id_programa' => [
                'required',
                'integer',
                Rule::exists(
                    'programa_postgrado',
                    'id_programa'
                ),
            ],

            'id_malla' => [
                'required',
                'integer',
                Rule::exists('malla_curricular', 'id_malla')
                    ->where('id_programa', $request->input('id_programa'))
                    ->where('activo', true),
            ],
        ]);

        // Validar nuevamente la relacion programa-malla.
        $malla = MallaCurricular::findOrFail(
            $datos['id_malla']
        );

        if ($malla->id_programa !== (int) $datos['id_programa']) {
            return response()->json([
                'success' => false,
                'message' => 'La malla curricular no pertenece al programa seleccionado',
            ], 422);
        }

        // Estado inicial por defecto.
        $datos['estado'] = $datos['estado'] ?? 'En Proceso';

        // PostgreSQL genera automaticamente id_edicion.
        $edicion = EdicionPrograma::create($datos);

        return response()->json([
            'success' => true,
            'message' => 'Edición creada correctamente',
            'data' => $edicion->load([
                'programa',
                'malla',
                'docentes',
            ]),
        ], 201);
    }

    // ========================================
    // ACTUALIZAR EDICION
    // ========================================

    public function actualizarEdicion(Request $request, int $id)
    {
        $edicion = EdicionPrograma::find($id);

        if (! $edicion) {
            return response()->json([
                'success' => false,
                'message' => 'Edición no encontrada',
            ], 404);
        }

        // Combinar las fechas actuales con las recibidas
        // para validar actualizaciones parciales.

        $fechaInicio = $request->input(
            'fecha_inicio',
            $edicion->fecha_inicio?->format('Y-m-d')
        );

        $fechaFin = $request->input(
            'fecha_fin',
            $edicion->fecha_fin?->format('Y-m-d')
        );

        if ($fechaInicio || $fechaFin) {
            Validator::make([
                'fecha_inicio' => $fechaInicio,
                'fecha_fin' => $fechaFin,
            ], [
                'fecha_inicio' => ['nullable', 'date_format:Y-m-d'],
                'fecha_fin' => ['nullable', 'date_format:Y-m-d', 'after_or_equal:fecha_inicio'],
            ])->validate();
        }

        // No se permite cambiar id_programa ni id_malla.

        $datos = $request->validate([
            // Nombre identificativo modificable
            'nombre_edicion' => [
                'sometimes',
                'required',
                'string',
                'max:100',
                'filled',
            ],

            'fecha_inicio' => [
                'sometimes',
                'nullable',
                'date_format:Y-m-d',
            ],

            'fecha_fin' => [
                'sometimes',
                'nullable',
                'date_format:Y-m-d',
            ],

            'duracion' => [
                'sometimes',
                'nullable',
                'string',
                'max:100',
            ],

            'horario' => [
                'sometimes',
                'nullable',
                'string',
                'max:150',
            ],

            'modalidad_estudio' => ['sometimes', 'nullable', 'string', Rule::in(['Virtual', 'Virtualidad', 'Presencial', 'Semipresencial'])],

            'descripcion' => [
                'sometimes',
                'nullable',
                'string',
            ],

            'modalidad_titulacion' => [
                'sometimes',
                'nullable',
                'string',
            ],

            'requisitos' => [
                'sometimes',
                'nullable',
                'string',
            ],

            'convocatoria' => [
                'sometimes',
                'nullable',
                'string',
            ],

            'formulario' => [
                'sometimes',
                'nullable',
                'string',
            ],

            'banner' => ['sometimes', 'nullable', 'url:http,https', 'max:2048'],
            'folleto' => ['sometimes', 'nullable', 'url:http,https', 'max:2048'],

            'estado' => [
                'sometimes',
                'required',
                Rule::in([
                    'En Proceso',
                    'Abierta',
                    'En Curso',
                    'Concluida',
                    'Cancelada',
                ]),
            ],
        ]);

        $edicion->update($datos);

        return response()->json([
            'success' => true,
            'message' => 'Edición actualizada correctamente',
            'data' => $edicion->fresh()->load([
                'programa',
                'malla',
                'docentes',
                'defensas',
            ]),
        ], 200);
    }

    // ========================================
    // ELIMINAR EDICION
    // ========================================

    public function eliminarEdicion(int $id)
    {
        $edicion = EdicionPrograma::find($id);

        if (! $edicion) {
            return response()->json([
                'success' => false,
                'message' => 'Edición no encontrada',
            ], 404);
        }

        // No eliminar si tiene docentes o defensas.
        if (
            $edicion->docentes()->exists() ||
            $edicion->defensas()->exists()
        ) {
            return response()->json([
                'success' => false,
                'message' => 'No se puede eliminar la edición porque tiene docentes o defensas relacionados',
            ], 409);
        }

        try {
            $edicion->delete();
        } catch (QueryException $error) {

            if ($error->getCode() === '23503') {
                return response()->json([
                    'success' => false,
                    'message' => 'No se puede eliminar la edición porque tiene registros relacionados',
                ], 409);
            }

            throw $error;
        }

        return response()->json([
            'success' => true,
            'message' => 'Edición eliminada correctamente',
        ], 200);
    }

    // ========================================
    // LISTAR CONVOCATORIAS PASADAS / HISTORICAS
    // ========================================

    public function listarConvocatoriasPasadas()
    {
        $ediciones = EdicionPrograma::with(['programa'])
            ->orderBy('fecha_inicio', 'desc')
            ->get();

        $resultado = $ediciones->map(function ($edicion) {
            $gestion = $edicion->fecha_inicio ? substr($edicion->fecha_inicio, 0, 4) : date('Y');

            return [
                'id' => $edicion->id_edicion,
                'id_edicion' => $edicion->id_edicion,
                'gestion' => $gestion,
                'nivel' => $edicion->programa?->tipo_programa ?? 'Postgrado',
                'titulo' => $edicion->nombre_edicion ?? "Convocatoria Gestión {$gestion}",
                'programa' => $edicion->programa?->nombre_programa ?? 'Programa de Postgrado',
                'resolucion_hcu' => 'Res. HCU '.$gestion,
                'enlace_pdf' => $edicion->convocatoria ?? null,
                'estado' => $edicion->estado,
            ];
        });

        return response()->json([
            'success' => true,
            'data' => $resultado,
        ], 200);
    }
}

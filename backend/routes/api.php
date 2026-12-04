<?php

use App\Http\Controllers\Api\DefensaTesisController;
use App\Http\Controllers\Api\InstitucionController;
use App\Http\Controllers\Api\NoticiaController;
use App\Http\Controllers\Api\UsuarioController;
use App\Http\Controllers\ArchivoController;
use App\Http\Controllers\AutenticacionController;
use App\Http\Controllers\DiplomadoController;
use App\Http\Controllers\DocenteController;
use App\Http\Controllers\EdicionProgramaController;
use App\Http\Controllers\MaestriaController;
use App\Http\Controllers\MallaCurricularController;
use App\Http\Controllers\MateriaController;
use App\Http\Controllers\ModuloController;
use App\Http\Controllers\ProgramaPostgradoController;
use App\Http\Controllers\PersonalAdministrativoController;
use App\Http\Controllers\RegistroAcademicoController;
use App\Http\Controllers\ReportesController;
use Illuminate\Support\Facades\Route;

/*
|--------------------------------------------------------------------------
| API REST - PORTAL DE POSTGRADO
| CARRERA DE ESTADISTICA - UMSA
|--------------------------------------------------------------------------
|
| PUBLICO:
| - Consultar convocatorias.
| - Consultar programas con ediciones vigentes.
| - Iniciar sesion.
|
| AUTENTICADO:
| - Consultar programas y registros academicos.
|
| ADMINISTRADOR:
| - Crear y actualizar registros academicos.
| - Activar y desactivar mallas, modulos, materias y docentes.
| - Administrar ediciones y asignaciones academicas.
|
*/

// ======================================================
// 1. RUTAS PUBLICAS
// ======================================================

Route::get(
    '/convocatorias',
    [EdicionProgramaController::class, 'listarConvocatorias']
);

Route::get(
    '/convocatorias-pasadas',
    [EdicionProgramaController::class, 'listarConvocatoriasPasadas']
);

Route::get('/institucion', [InstitucionController::class, 'show']);
Route::get('/institucion/info', [InstitucionController::class, 'show']);
Route::get('/personal-administrativo', [PersonalAdministrativoController::class, 'publico']);
Route::get('/noticias', [NoticiaController::class, 'index']);
Route::get('/defensas-tesis/publicas', [DefensaTesisController::class, 'publicas']);

Route::post(
    '/auth/login',
    [AutenticacionController::class, 'loginApi']
)->middleware('throttle:login');

Route::get(
    '/programas/activos',
    [ProgramaPostgradoController::class, 'listarProgramasActivos']
);

Route::get(
    '/docentes/publicos',
    [DocenteController::class, 'listarDocentesPublicos']
);

Route::get(
    '/programas/{id}',
    [ProgramaPostgradoController::class, 'obtenerPrograma']
);

Route::get(
    '/programas/{id}/malla',
    [MallaCurricularController::class, 'listarMallasPorPrograma']
);

Route::get(
    '/programas/{id}/mallas',
    [MallaCurricularController::class, 'listarMallasPorPrograma']
);

// ======================================================
// 2. RUTAS AUTENTICADAS
// ======================================================

Route::middleware('auth:sanctum')->group(function () {

    // ==============================================
    // AUTENTICACION
    // ==============================================

    // SUBMODULO 4.2: DEFENSAS DE TESIS (CONSULTA)
    Route::get('/defensas-tesis', [DefensaTesisController::class, 'index']);
    Route::get('/defensas-tesis/{id}', [DefensaTesisController::class, 'show']);

    Route::get(
        '/auth/me',
        [AutenticacionController::class, 'perfilApi']
    );

    Route::post(
        '/auth/logout',
        [AutenticacionController::class, 'logoutApi']
    );

    // ==============================================
    // PROGRAMAS
    // ==============================================

    Route::get(
        '/programas',
        [ProgramaPostgradoController::class, 'listarProgramas']
    );

    // ==============================================
    // MAESTRIAS
    // ==============================================

    Route::get(
        '/maestrias',
        [MaestriaController::class, 'listarMaestrias']
    );

    Route::get(
        '/maestrias/{id}',
        [MaestriaController::class, 'obtenerMaestria']
    );

    // ==============================================
    // DIPLOMADOS
    // ==============================================

    Route::get(
        '/diplomados',
        [DiplomadoController::class, 'listarDiplomados']
    );

    Route::get(
        '/diplomados/{id}',
        [DiplomadoController::class, 'obtenerDiplomado']
    );

    // ==============================================
    // MALLAS CURRICULARES
    // ==============================================

    Route::get(
        '/mallas',
        [MallaCurricularController::class, 'listarMallas']
    );

    Route::get(
        '/mallas/{id}',
        [MallaCurricularController::class, 'obtenerMalla']
    );

    // ==============================================
    // MODULOS
    // ==============================================

    Route::get(
        '/modulos',
        [ModuloController::class, 'listarModulos']
    );

    Route::get(
        '/mallas/{id}/modulos',
        [ModuloController::class, 'listarModulosPorMalla']
    );

    Route::get(
        '/modulos/{id}',
        [ModuloController::class, 'obtenerModulo']
    );

    // ==============================================
    // MATERIAS
    // ==============================================

    Route::get(
        '/materias',
        [MateriaController::class, 'listarMaterias']
    );

    Route::get(
        '/materias/{id}',
        [MateriaController::class, 'obtenerMateria']
    );

    // ==============================================
    // EDICIONES
    // ==============================================

    Route::get(
        '/ediciones',
        [EdicionProgramaController::class, 'listarEdiciones']
    );

    Route::get(
        '/programas/{id}/ediciones',
        [EdicionProgramaController::class, 'listarEdicionesPorPrograma']
    );

    Route::get(
        '/ediciones/{id}',
        [EdicionProgramaController::class, 'obtenerEdicion']
    );

    // ==============================================
    // DOCENTES
    // ==============================================

    Route::get(
        '/docentes',
        [DocenteController::class, 'listarDocentes']
    );

    Route::get(
        '/docentes/{id}',
        [DocenteController::class, 'obtenerDocente']
    );

    Route::get(
        '/ediciones/{id}/docentes',
        [DocenteController::class, 'listarDocentesPorEdicion']
    );

    // ==================================================
    // 3. RUTAS EXCLUSIVAS DE ADMINISTRADOR
    // ==================================================

    Route::middleware('administrador')->group(function () {

        Route::get('/admin/reportes/metricas', [ReportesController::class, 'metricas']);

        Route::get('/admin/personal-administrativo', [PersonalAdministrativoController::class, 'administrar']);
        Route::post('/personal-administrativo/upload-foto', [PersonalAdministrativoController::class, 'subirFoto']);
        Route::post('/personal-administrativo', [PersonalAdministrativoController::class, 'crear']);
        Route::put('/personal-administrativo/{id}', [PersonalAdministrativoController::class, 'actualizar']);
        Route::patch('/personal-administrativo/{id}/desactivar', [PersonalAdministrativoController::class, 'desactivar']);
        Route::patch('/personal-administrativo/{id}/reactivar', [PersonalAdministrativoController::class, 'reactivar']);

        Route::get('/admin/noticias', [NoticiaController::class, 'administrar']);
        Route::post('/admin/noticias', [NoticiaController::class, 'store']);
        Route::put('/admin/noticias/{id}', [NoticiaController::class, 'update']);
        Route::delete('/admin/noticias/{id}', [NoticiaController::class, 'destroy']);

        Route::post(
            '/docentes/upload-foto',
            [DocenteController::class, 'subirFoto']
        );

        Route::post(
            '/ediciones/archivos/{tipo}',
            [ArchivoController::class, 'subirArchivoEdicion']
        )->whereIn('tipo', ['banner', 'folleto']);

        Route::post('/defensas/upload-banner', [ArchivoController::class, 'subirBannerDefensa']);

        // ==========================================
        // PROGRAMAS
        // ==========================================

        Route::post(
            '/programas',
            [ProgramaPostgradoController::class, 'crearPrograma']
        );

        Route::put(
            '/programas/{id}',
            [ProgramaPostgradoController::class, 'actualizarPrograma']
        );

        Route::patch(
            '/programas/{id}/promocionar',
            [ProgramaPostgradoController::class, 'promocionarPrograma']
        );

        Route::delete(
            '/programas/{id}',
            [ProgramaPostgradoController::class, 'eliminarPrograma']
        );

        Route::patch(
            '/programas/{id}/desactivar',
            [ProgramaPostgradoController::class, 'desactivarPrograma']
        );

        Route::patch(
            '/programas/{id}/reactivar',
            [ProgramaPostgradoController::class, 'reactivarPrograma']
        );

        // ==========================================
        // MAESTRIAS
        // ==========================================

        Route::put(
            '/maestrias/{id}',
            [MaestriaController::class, 'actualizarMaestria']
        );

        // ==========================================
        // MALLAS CURRICULARES
        // ==========================================

        Route::post(
            '/mallas',
            [MallaCurricularController::class, 'crearMalla']
        );

        Route::put(
            '/mallas/{id}',
            [MallaCurricularController::class, 'actualizarMalla']
        );

        Route::patch(
            '/mallas/{id}/desactivar',
            [MallaCurricularController::class, 'desactivarMalla']
        );

        Route::patch(
            '/mallas/{id}/reactivar',
            [MallaCurricularController::class, 'reactivarMalla']
        );

        // ==========================================
        // MODULOS
        // ==========================================

        Route::post(
            '/modulos',
            [ModuloController::class, 'crearModulo']
        );

        Route::put(
            '/modulos/{id}',
            [ModuloController::class, 'actualizarModulo']
        );

        Route::delete(
            '/modulos/{id}',
            [ModuloController::class, 'eliminarModulo']
        );

        Route::patch(
            '/modulos/{id}/desactivar',
            [ModuloController::class, 'desactivarModulo']
        );

        Route::patch(
            '/modulos/{id}/reactivar',
            [ModuloController::class, 'reactivarModulo']
        );

        // ==========================================
        // MATERIAS
        // ==========================================

        Route::post(
            '/materias',
            [MateriaController::class, 'crearMateria']
        );

        Route::put(
            '/materias/{id}',
            [MateriaController::class, 'actualizarMateria']
        );

        Route::post(
            '/modulos/{id}/materias',
            [MateriaController::class, 'asignarMateriaModulo']
        );

        Route::post(
            '/mallas/{id}/materias',
            [MateriaController::class, 'asignarMateriaDiplomado']
        );

        Route::patch(
            '/materias/{id}/desactivar',
            [MateriaController::class, 'desactivarMateria']
        );

        Route::patch(
            '/materias/{id}/reactivar',
            [MateriaController::class, 'reactivarMateria']
        );

        // ==========================================
        // EDICIONES
        // ==========================================

        Route::post(
            '/ediciones',
            [EdicionProgramaController::class, 'crearEdicion']
        );

        Route::put(
            '/ediciones/{id}',
            [EdicionProgramaController::class, 'actualizarEdicion']
        );

        Route::delete(
            '/ediciones/{id}',
            [EdicionProgramaController::class, 'eliminarEdicion']
        );

        // ==========================================
        // DOCENTES
        // ==========================================

        Route::post(
            '/docentes',
            [DocenteController::class, 'crearDocente']
        );

        Route::put(
            '/docentes/{id}',
            [DocenteController::class, 'actualizarDocente']
        );

        Route::delete(
            '/docentes/{id}',
            [DocenteController::class, 'eliminarDocente']
        );

        Route::patch(
            '/docentes/{id}/desactivar',
            [DocenteController::class, 'desactivarDocente']
        );

        Route::patch(
            '/docentes/{id}/reactivar',
            [DocenteController::class, 'reactivarDocente']
        );

        Route::post(
            '/ediciones/{id}/docentes',
            [DocenteController::class, 'asignarDocente']
        );

        Route::delete(
            '/ediciones/{id}/docentes/{idDoc}',
            [DocenteController::class, 'quitarDocente']
        );

        // ==========================================
        // REGISTRO ACADEMICO COMPLETO
        // ==========================================

        Route::post(
            '/registros-academicos',
            [RegistroAcademicoController::class, 'registrar']
        );

        // ==========================================
        // SUBMODULO 4.1: GESTION DE USUARIOS
        // ==========================================

        Route::apiResource('usuarios', UsuarioController::class);
        Route::patch('usuarios/{usuario}/desactivar', [UsuarioController::class, 'desactivar']);
        Route::patch('usuarios/{usuario}/reactivar', [UsuarioController::class, 'reactivar']);

        // ==========================================
        // SUBMODULO 4.2: DEFENSAS DE TESIS (ADMIN)
        // ==========================================

        Route::post('/defensas-tesis', [DefensaTesisController::class, 'store']);
        Route::put('/defensas-tesis/{id}', [DefensaTesisController::class, 'update']);
        Route::delete('/defensas-tesis/{id}', [DefensaTesisController::class, 'destroy']);

        // ==========================================
        // SUBMODULO 4.3: INFORMACION INSTITUCIONAL (ADMIN)
        // ==========================================

        Route::put('/institucion', [InstitucionController::class, 'update']);
        Route::put('/institucion/info', [InstitucionController::class, 'update']);
        Route::put('/admin/institucion/info', [InstitucionController::class, 'update']);
    });
});

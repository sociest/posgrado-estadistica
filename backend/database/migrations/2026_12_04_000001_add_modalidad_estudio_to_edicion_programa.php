<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::table('edicion_programa', function (Blueprint $table): void {
            $table->string('modalidad_estudio', 30)->nullable()->after('horario');
        });
    }

    public function down(): void
    {
        Schema::table('edicion_programa', function (Blueprint $table): void {
            $table->dropColumn('modalidad_estudio');
        });
    }
};

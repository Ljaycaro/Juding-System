<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    /**
     * Run the migrations.
     */
    public function up(): void
    {
        Schema::create('applied_violations', function (Blueprint $table){
            $table->id();
            $table->foreignId('team_id')->constrained('teams')->onDelete('CASCADE')->onUpdate('CASCADE');
            $table->foreignId('event_id')->constrained('events')->onDelete('CASCADE')->onUpdate('CASCADE');
            $table->foreignId('violation_id')->constrained('violations')->onDelete('CASCADE')->onUpdate('CASCADE');
            $table->timestamps();
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('applied_violations');
    }
};

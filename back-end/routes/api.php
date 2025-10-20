<?php

use Illuminate\Http\Request;
use Illuminate\Support\Facades\Route;
use App\Http\Controllers\Admin\AuthController;
use App\Http\Controllers\Admin\EventController;
use App\Http\Controllers\Admin\JudgeController;
use App\Http\Controllers\Admin\TeamController;
use App\Http\Controllers\Admin\ViolationController;
use App\Http\Controllers\Tabulator\TabulatorAuthController;
use App\Http\Controllers\Judge\JudgeAuthController;

Route::post('/register', [AuthController::class, 'register']);
Route::post('/login', [AuthController::class, 'login']);
Route::post('/verify-role', [AuthController::class, 'verifyRole']);

Route::post('/judge/login', [JudgeAuthController::class, 'login']);
Route::post('/tabulator/login', [TabulatorAuthController::class, 'login']);


Route::middleware('auth:sanctum')->post('/logout', [AuthController::class, 'logout']);
Route::middleware('auth:sanctum')->post('/user', function (Request $request) {
    return $request->user();
});

Route::middleware('auth:sanctum')->group(function () {
    Route::get('/teams', [TeamController::class, 'index']);
    Route::post('/teams/create', [TeamController::class, 'store']);
    Route::put('/teams/{id}', [TeamController::class, 'update']);
    Route::delete('/teams/{id}', [TeamController::class, 'destroy']);
    Route::get('/teams/count', [TeamController::class, 'count']);
});

Route::middleware('auth:sanctum')->group(function () {
    Route::get('/events/count', [EventController::class, 'count']);
    Route::get('/events', [EventController::class, 'index']);
    Route::post('/events/create', [EventController::class, 'store']);
    Route::put('/events/edit/{event}', [EventController::class, 'update']);
    Route::delete('/events/{event}', [EventController::class, 'destroy']);
    Route::get('/events/{event}/criteria', [EventController::class, 'getEventCriteria']);
    Route::get('/events/judges/{event}', [EventController::class, 'getEventJudges']);

});

Route::middleware('auth:sanctum')->group(function () {
    Route::get('/judges', [JudgeController::class, 'index']);         
    Route::post('/judges', [JudgeController::class, 'store']); 
    Route::put('/judges/{judge}', [JudgeController::class, 'update']); 
    Route::delete('/judges/{judge}', [JudgeController::class, 'destroy']); 
    Route::get('/judges/count', [JudgeController::class, 'count']);   
    Route::get('/judges/events/{judge}', [JudgeController::class, 'getEvents']);   
    Route::post('/judges/event/finalize', [JudgeController::class, 'finalizeEvent']);
    Route::post('/judges/event/score', [JudgeController::class, 'getEventScore']);
    Route::get('/judges/{judge}/finalized', [JudgeController::class, 'getJudgedEvent']);
});

Route::middleware('auth:sanctum')->group(function () {

    Route::get('/violations/applied/{event}', [ViolationController::class, 'getViolationsOfEvent']);
    Route::post('/violations/apply', [ViolationController::class, 'assignViolationToTeam']);

    Route::get('/violations', [ViolationController::class, 'index']);
    Route::post('/violations', [ViolationController::class, 'store']);
    Route::get('/violations/count', [ViolationController::class, 'count']);   
    Route::get('/violations/{violation}', [ViolationController::class, 'show']);
    Route::put('/violations/{violation}', [ViolationController::class, 'update']);
    Route::delete('/violations/{violation}', [ViolationController::class, 'destroy']);


    
});
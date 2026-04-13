<?php

use Illuminate\Support\Facades\Route;
use App\Http\Controllers\AuthController;
use App\Http\Controllers\CandidatureController;
use App\Http\Controllers\StageController;

Route::post('/register', [AuthController::class, 'register']);
Route::post('/login', [AuthController::class, 'login']);
Route::post('/forgot-password', [AuthController::class, 'forgotPassword']);
Route::post('/reset-password', [AuthController::class, 'resetPassword']);
Route::get('/stages', [StageController::class, 'index']);

Route::middleware('auth:sanctum')->group(function () {

    Route::post('/logout', [AuthController::class, 'logout']);
    Route::get('/profile', [AuthController::class, 'profile']);
    Route::put('/profile', [AuthController::class, 'updateProfile']);

    Route::post('/candidatures', [CandidatureController::class, 'store']);
    Route::get('/mes-candidatures/{user_id}', [CandidatureController::class, 'mesCandidatures']);

    Route::post('/entreprise/stages', [StageController::class, 'store']);

    Route::put('/candidatures/{id}', [CandidatureController::class, 'updateStatus']);
    Route::get('/candidatures', [CandidatureController::class, 'index']);
});

Route::middleware(['auth:sanctum', 'admin'])->group(function () {

    Route::get('/admin/users', [AuthController::class, 'allUsers']);
    Route::delete('/admin/users/{id}', [AuthController::class, 'deleteUser']);

    Route::get('/admin/stages', [StageController::class, 'index']);
    Route::delete('/admin/stages/{id}', [StageController::class, 'destroy']);

    Route::get('/admin/candidatures', [CandidatureController::class, 'index']);
});
<?php

use Illuminate\Support\Facades\Route;
use App\Http\Controllers\SessionController;

Route::get('/', function () {
    return view('welcome');
});
Route::get('/formulaire', function () {
    return view('formulaire');
});
Route::get('/result', function (Illuminate\Http\Request $request) {
    $data = $request->all();
    return view('result', ['data' => $data]);
});
Route::get('/form', [SessionController::class, 'form'])->name('form');
Route::post('/form', [SessionController::class, 'store'])->name('store');
Route::get('/profile', [SessionController::class, 'profile'])->name('profile');
Route::get('/destroy', [SessionController::class, 'destroy'])->name('destroy');
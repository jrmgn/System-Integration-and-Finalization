<?php

use Illuminate\Http\Request;
use Illuminate\Support\Facades\Route;
use Illuminate\Support\Facades\Http;
use App\Http\Controllers\ProfileController;
use App\Http\Controllers\InventoryController;

Route::get('/user', function (Request $request) {
    return $request->user();
})->middleware('auth:sanctum');

Route::post('/profiles', [ProfileController::class, 'store']);

Route::post('/inventory', [InventoryController::class, 'store']);

Route::post('/optimize-route', function (Request $request) {
    $response = Http::post('http://127.0.0.1:5000/optimize-route', [
        'locations' => $request->locations
    ]);

    return $response->json();
});

Route::get('/profiles', function() {
    return App\Models\Profile::all();
});
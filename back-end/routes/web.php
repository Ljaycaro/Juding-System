<?php

use Illuminate\Support\Facades\Route;


// API routes will still work normally from routes/api.php

// Serve React app for all other routes
Route::get('/{any}', function () {
    return file_get_contents(public_path('index.html'));
})->where('any', '.*');
<?php

use App\Http\Controllers\CompanyProfileController;
use App\Http\Controllers\ContactController;
use Illuminate\Support\Facades\Route;

Route::controller(CompanyProfileController::class)->group(function () {
    Route::get('/', 'index')->name('home');
    Route::get('/tentang', 'about')->name('about');
    Route::get('/produk-pasokan', 'products')->name('products');
    Route::get('/kegiatan', 'activities')->name('activities');
    Route::get('/sertifikasi', 'certifications')->name('certifications');
    Route::get('/kontak', 'contact')->name('contact');
});

Route::post('/kontak', [ContactController::class, 'store'])->name('contact.store');

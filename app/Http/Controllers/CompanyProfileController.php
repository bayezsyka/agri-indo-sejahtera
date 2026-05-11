<?php

namespace App\Http\Controllers;

use Inertia\Inertia;
use Inertia\Response;

class CompanyProfileController extends Controller
{
    public function index(): Response
    {
        return Inertia::render('Home');
    }

    public function about(): Response
    {
        return Inertia::render('About');
    }

    public function products(): Response
    {
        return Inertia::render('Products');
    }

    public function activities(): Response
    {
        return Inertia::render('Activities');
    }

    public function certifications(): Response
    {
        return Inertia::render('Certifications');
    }

    public function contact(): Response
    {
        return Inertia::render('Contact');
    }
}

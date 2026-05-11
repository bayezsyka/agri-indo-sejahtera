<?php

namespace Tests\Feature;

use Inertia\Testing\AssertableInertia as Assert;
use PHPUnit\Framework\Attributes\DataProvider;
use Tests\TestCase;

class CompanyProfilePagesTest extends TestCase
{
    public static function pagesProvider(): array
    {
        return [
            ['/', 'Home'],
            ['/tentang', 'About'],
            ['/produk-pasokan', 'Products'],
            ['/kegiatan', 'Activities'],
            ['/sertifikasi', 'Certifications'],
            ['/kontak', 'Contact'],
        ];
    }

    #[DataProvider('pagesProvider')]
    public function test_public_company_profile_pages_are_accessible(string $uri, string $component): void
    {
        $this->get($uri)
            ->assertOk()
            ->assertInertia(fn (Assert $page) => $page->component($component));
    }
}

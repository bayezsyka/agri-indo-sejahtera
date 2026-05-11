<?php

namespace Tests\Feature;

use Tests\TestCase;

class ContactMessageTest extends TestCase
{
    public function test_contact_message_can_be_submitted(): void
    {
        $response = $this->post('/kontak', [
            'name' => 'Budi Santoso',
            'company' => 'CV Pangan Sejahtera',
            'phone' => '081234567890',
            'email' => 'budi@example.com',
            'message' => 'Kami ingin berdiskusi terkait kebutuhan pasokan bawang merah.',
        ]);

        $response
            ->assertRedirect()
            ->assertSessionHas('success');
    }

    public function test_contact_message_validation_is_enforced(): void
    {
        $response = $this->from('/kontak')->post('/kontak', [
            'name' => '',
            'company' => str_repeat('a', 161),
            'phone' => '',
            'email' => 'email-tidak-valid',
            'message' => '',
        ]);

        $response
            ->assertRedirect('/kontak')
            ->assertSessionHasErrors(['name', 'company', 'phone', 'email', 'message']);
    }
}

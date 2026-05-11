<?php

namespace App\Http\Controllers;

use App\Http\Requests\ContactMessageRequest;
use Illuminate\Http\RedirectResponse;

class ContactController extends Controller
{
    public function store(ContactMessageRequest $request): RedirectResponse
    {
        $payload = $request->validated();

        try {
            $this->prepareDeliveryPayload($payload);

            return back()->with('success', 'Pesan Anda telah diterima. Tim PT AIS akan menindaklanjuti melalui kontak yang tersedia.');
        } catch (\Throwable $exception) {
            report($exception);

            return back()
                ->withInput()
                ->with('error', 'Pesan belum dapat diproses saat ini. Silakan coba kembali atau hubungi PT AIS melalui WhatsApp.');
        }
    }

    /**
     * Placeholder integrasi agar mudah dihubungkan ke email, WhatsApp, atau API lain.
     */
    protected function prepareDeliveryPayload(array $payload): array
    {
        return [
            'channel' => 'pending-integration',
            'submitted_at' => now()->toIso8601String(),
            'payload' => $payload,
        ];
    }
}

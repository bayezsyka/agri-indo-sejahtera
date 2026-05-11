import { useForm } from '@inertiajs/react';
import { route } from 'ziggy-js';

import { showError } from '../../lib/swal';
import Button from '../ui/Button';
import Card from '../ui/Card';
import FormInput from './FormInput';
import FormTextarea from './FormTextarea';

export default function ContactForm() {
    const { data, setData, post, processing, errors, reset } = useForm({
        name: '',
        company: '',
        phone: '',
        email: '',
        message: '',
    });

    const handleSubmit = (event) => {
        event.preventDefault();

        post(route('contact.store'), {
            preserveScroll: true,
            onSuccess: () => {
                reset();
            },
            onError: () => {
                showError('Periksa kembali data kontak Anda. Beberapa field masih perlu diperbaiki.');
            },
        });
    };

    return (
        <Card>
            <form onSubmit={handleSubmit} className="space-y-5">
                <div className="grid gap-5 md:grid-cols-2">
                    <FormInput
                        label="Nama"
                        name="name"
                        value={data.name}
                        onChange={(event) => setData('name', event.target.value)}
                        error={errors.name}
                        placeholder="Nama lengkap"
                        required
                    />
                    <FormInput
                        label="Perusahaan/Instansi"
                        name="company"
                        value={data.company}
                        onChange={(event) => setData('company', event.target.value)}
                        error={errors.company}
                        placeholder="Nama perusahaan atau instansi"
                    />
                </div>

                <div className="grid gap-5 md:grid-cols-2">
                    <FormInput
                        label="Nomor Telepon"
                        name="phone"
                        value={data.phone}
                        onChange={(event) => setData('phone', event.target.value)}
                        error={errors.phone}
                        placeholder="Contoh: 08xxxxxxxxxx"
                        required
                    />
                    <FormInput
                        label="Email"
                        name="email"
                        type="email"
                        value={data.email}
                        onChange={(event) => setData('email', event.target.value)}
                        error={errors.email}
                        placeholder="nama@email.com"
                    />
                </div>

                <FormTextarea
                    label="Pesan"
                    name="message"
                    value={data.message}
                    onChange={(event) => setData('message', event.target.value)}
                    error={errors.message}
                    placeholder="Sampaikan kebutuhan pasokan, komoditas, atau kerja sama yang ingin dibahas."
                    required
                    rows={6}
                />

                <div className="flex flex-wrap items-center justify-between gap-3">
                    <p className="text-sm leading-6 text-ais-ink/65">
                        Form ini belum menyimpan data ke database dan disiapkan agar mudah dihubungkan ke email, WhatsApp,
                        atau API pada tahap berikutnya.
                    </p>
                    <Button type="submit" disabled={processing}>
                        {processing ? 'Mengirim...' : 'Kirim Pesan'}
                    </Button>
                </div>
            </form>
        </Card>
    );
}

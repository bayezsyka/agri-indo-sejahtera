import Swal from 'sweetalert2';

const baseOptions = {
    confirmButtonColor: '#7d9b5f',
    customClass: {
        popup: 'rounded-[1.5rem]',
        confirmButton: 'rounded-full px-5 py-3 font-semibold',
    },
};

export function showSuccess(message) {
    return Swal.fire({
        ...baseOptions,
        icon: 'success',
        title: 'Berhasil',
        text: message,
    });
}

export function showError(message) {
    return Swal.fire({
        ...baseOptions,
        icon: 'error',
        title: 'Belum Berhasil',
        text: message,
    });
}

export function confirmAction(options = {}) {
    return Swal.fire({
        ...baseOptions,
        icon: 'question',
        title: 'Konfirmasi',
        showCancelButton: true,
        confirmButtonText: 'Lanjutkan',
        cancelButtonText: 'Batal',
        ...options,
    });
}

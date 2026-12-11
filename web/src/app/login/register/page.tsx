"use client";

import Link from "next/link";
import { useState } from "react";
import { PublicPageShell, PublicToast } from "@/components/fcc/user/public-shell";
import { PublicDateField, PublicField, PublicFormPage, PublicInput, PublicPasswordInput, PublicSelect, PublicSubmitButton } from "@/components/fcc/user/public-form";

export default function RegisterPage() {
  const [birthDate, setBirthDate] = useState("");
  const [notice, setNotice] = useState<string | null>(null);

  return (
    <PublicPageShell>
      <PublicFormPage title="Form Registrasi">
        <form
          className="space-y-2.5"
          onSubmit={(event) => {
            event.preventDefault();
            setNotice("Pendaftaran contoh terkirim. Menunggu verifikasi admin.");
          }}>
          <PublicField label="Nama Lengkap" htmlFor="register-name" required>
            <PublicInput id="register-name" name="name" autoComplete="name" placeholder="Karina Widyadhari" required />
          </PublicField>

          <PublicField label="Email" htmlFor="register-email" required>
            <PublicInput id="register-email" name="email" type="email" autoComplete="email" placeholder="karina1212@gmail.com" required />
          </PublicField>

          <PublicField label="Nomor Telepon" htmlFor="register-phone" required>
            <PublicInput id="register-phone" name="phone" type="tel" inputMode="tel" autoComplete="tel" placeholder="08123******" required />
          </PublicField>

          <div className="grid grid-cols-2 gap-2.5">
            <PublicField label="Umur" htmlFor="register-birth-date" required>
              <PublicDateField id="register-birth-date" value={birthDate} onChange={setBirthDate} />
            </PublicField>

            <PublicField label="Jenis Kelamin" htmlFor="register-gender" required>
              <PublicSelect id="register-gender" name="gender" required defaultValue="">
                <option value="" disabled>
                  Jenis kelamin
                </option>
                <option value="laki-laki">Laki-laki</option>
                <option value="perempuan">Perempuan</option>
              </PublicSelect>
            </PublicField>
          </div>

          <PublicField label="Kelas" htmlFor="register-class" required>
            <PublicSelect id="register-class" name="class" required defaultValue="">
              <option value="" disabled>
                Pilih Kelas
              </option>
              <option value="boxing">Boxing</option>
              <option value="muay-thai">Muay Thai</option>
            </PublicSelect>
          </PublicField>

          <PublicField label="Kategori" htmlFor="register-category" required>
            <PublicSelect id="register-category" name="category" required defaultValue="">
              <option value="" disabled>
                Pilih Kategori
              </option>
              <option value="umum">Umum</option>
              <option value="pelajar">Pelajar</option>
            </PublicSelect>
          </PublicField>

          <div role="separator" aria-orientation="horizontal" className="my-1 h-px bg-white/20" />

          <PublicField label="Password" htmlFor="register-password" required>
            <PublicPasswordInput id="register-password" name="password" autoComplete="new-password" placeholder="Masukkan password" required />
          </PublicField>

          <PublicField label="Konfirmasi Password" htmlFor="register-password-confirm" required>
            <PublicPasswordInput id="register-password-confirm" name="passwordConfirm" autoComplete="new-password" placeholder="Ulangi password" required />
          </PublicField>

          <PublicSubmitButton>Registrasi</PublicSubmitButton>

          <p className="pt-1 text-center text-[13px] font-medium leading-4 text-white/70">
            Sudah punya akun?{" "}
            <Link href="/login" className="font-medium text-[#c9ba76] underline decoration-[#c9ba76]/80 underline-offset-2">
              Kembali ke Login
            </Link>
          </p>
        </form>
      </PublicFormPage>

      <PublicToast message={notice} onClose={() => setNotice(null)} />
    </PublicPageShell>
  );
}

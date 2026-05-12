class Kandidat {

    constructor(nama) {
        this.nama = nama;
        this.jumlahSuara = 0;
    }

}

class Pemilih {

    constructor(id, nama) {
        this.id = id;
        this.nama = nama;
        this.sudahMemilih = false;
    }

}

class SistemVoting {

    constructor() {
        this.daftarKandidat = [];
        this.daftarPemilih = [];
    }

    tambahKandidat(nama) {

        const kandidat = new Kandidat(nama);

        this.daftarKandidat.push(kandidat);
    }

    tambahPemilih(nama) {

        const id = this.daftarPemilih.length + 1;

        const pemilih = new Pemilih(id, nama);

        this.daftarPemilih.push(pemilih);
    }

    voting(voterId, kandidatNama) {

        const pemilih = this.daftarPemilih.find(
            p => p.id == voterId
        );

        const kandidat = this.daftarKandidat.find(
            k => k.nama == kandidatNama
        );

        // Validasi
        if (!pemilih || !kandidat) {
            return false;
        }

        // Anti voting ganda
        if (pemilih.sudahMemilih) {
            return false;
        }

        kandidat.jumlahSuara++;

        pemilih.sudahMemilih = true;

        return true;
    }

    hitungHasil() {
        return this.daftarKandidat;
    }

}

module.exports = {
    Kandidat,
    Pemilih,
    SistemVoting
};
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
        this.totalSuara = 0;
    }

    tambahKandidat(nama) {

        const kandidat = new Kandidat(nama);

        this.daftarKandidat.push(kandidat);

        updateKandidat();
        tampilkanHasil();
        updateStatistik();
        updateChart();

        tambahRiwayat(
            `Kandidat "${nama}" ditambahkan`
        );
    }

    tambahPemilih(nama) {

        const id = this.daftarPemilih.length + 1;

        const pemilih = new Pemilih(id, nama);

        this.daftarPemilih.push(pemilih);

        updatePemilih();
        updateStatistik();

        tambahRiwayat(
            `Pemilih "${nama}" terdaftar`
        );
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

            alert("Data tidak ditemukan");

            return;
        }

        // Anti voting ganda
        // Anti voting ganda
        if (pemilih.sudahMemilih === true) {

            alert(
                "Pemilih ini sudah melakukan voting!"
            );

            tambahRiwayat(
                `${pemilih.nama} mencoba voting ulang`
            );

            return;
        }
        // Tambah suara
        kandidat.jumlahSuara++;

        this.totalSuara++;

        // Tandai sudah voting
        pemilih.sudahMemilih = true;

        tampilkanHasil();
        updateStatistik();
        updateChart();

        tambahRiwayat(
            `${pemilih.nama} memilih ${kandidat.nama}`
        );

        alert("Voting berhasil!");
    }

    hitungHasil() {
        return this.daftarKandidat;
    }

}

// =====================================
// OBJECT APP
// =====================================

const app = new SistemVoting();

let chart;

// =====================================
// TAMBAH PEMILIH
// =====================================

function tambahPemilih() {

    const input =
        document.getElementById("voterName");

    if (input.value === "") {

        alert("Nama pemilih wajib diisi");

        return;
    }

    app.tambahPemilih(input.value);

    input.value = "";
}

// =====================================
// TAMBAH KANDIDAT
// =====================================

function tambahKandidat() {

    const input =
        document.getElementById("candidateName");

    if (input.value === "") {

        alert("Nama kandidat wajib diisi");

        return;
    }

    app.tambahKandidat(input.value);

    input.value = "";
}

// =====================================
// UPDATE PEMILIH
// =====================================

function updatePemilih() {

    const select =
        document.getElementById("voterSelect");

    select.innerHTML =
        '<option value="">-- Pilih Pemilih --</option>';

    app.daftarPemilih.forEach((pemilih) => {

        select.innerHTML += `
            <option value="${pemilih.id}">
                ${pemilih.nama}
            </option>
        `;
    });
}

// =====================================
// UPDATE KANDIDAT
// =====================================

function updateKandidat() {

    const select =
        document.getElementById("candidateSelect");

    select.innerHTML =
        '<option value="">-- Pilih Kandidat --</option>';

    app.daftarKandidat.forEach((kandidat) => {

        select.innerHTML += `
            <option value="${kandidat.nama}">
                ${kandidat.nama}
            </option>
        `;
    });
}

// =====================================
// HASIL VOTING
// =====================================

function tampilkanHasil() {

    const hasil =
        document.getElementById("hasilVoting");

    hasil.innerHTML = "";

    const total =
        app.totalSuara || 1;

    app.hitungHasil().forEach((kandidat) => {

        const persen =
            (kandidat.jumlahSuara / total) * 100;

        hasil.innerHTML += `

            <div class="hasil-item">

                <div class="hasil-top">

                    <span>${kandidat.nama}</span>

                    <span>
                        ${kandidat.jumlahSuara} Suara
                    </span>

                </div>

                <div class="progress">

                    <div
                        class="progress-bar"
                        style="width:${persen}%"
                    ></div>

                </div>

            </div>

        `;
    });
}

// =====================================
// UPDATE STATISTIK
// =====================================

function updateStatistik() {

    document.getElementById(
        "totalPemilih"
    ).innerText =
        app.daftarPemilih.length;

    document.getElementById(
        "totalKandidat"
    ).innerText =
        app.daftarKandidat.length;

    document.getElementById(
        "totalSuara"
    ).innerText =
        app.totalSuara;
}

// =====================================
// GRAFIK
// =====================================

function updateChart() {

    const ctx =
        document.getElementById("voteChart");

    const labels =
        app.daftarKandidat.map(
            kandidat => kandidat.nama
        );

    const data =
        app.daftarKandidat.map(
            kandidat => kandidat.jumlahSuara
        );

    if (chart) {
        chart.destroy();
    }

    chart = new Chart(ctx, {

        type: 'bar',

        data: {

            labels: labels,

            datasets: [{

                label: 'Jumlah Suara',

                data: data,

                borderWidth: 2

            }]
        }
    });
}

// =====================================
// RIWAYAT
// =====================================

function tambahRiwayat(teks) {

    const history =
        document.getElementById("historyList");

    history.innerHTML = `
        <div class="history-item">
            ${teks}
        </div>
    ` + history.innerHTML;
}

// =====================================
// VOTING
// =====================================

function vote() {

    const voterId =
        document.getElementById("voterSelect").value;

    const kandidatNama =
        document.getElementById("candidateSelect").value;

    if (
        voterId === "" ||
        kandidatNama === ""
    ) {

        alert("Pilih pemilih dan kandidat!");

        return;
    }

    app.voting(voterId, kandidatNama);
}

// =====================================
// WINDOW
// =====================================

window.tambahPemilih = tambahPemilih;
window.tambahKandidat = tambahKandidat;
window.vote = vote;
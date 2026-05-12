const {
    SistemVoting
} = require("../js/voting.cjs");

describe("E-Voting Automation Test", () => {

    // =====================================
    // UNIT TEST VOTING
    // =====================================

    test("Unit Test Voting", () => {

        const app = new SistemVoting();

        app.tambahKandidat("Kandidat A");

        app.tambahPemilih("Arya");

        app.voting(1, "Kandidat A");

        expect(
            app.daftarKandidat[0].jumlahSuara
        ).toBe(1);

        console.log("Unit Test Voting: PASS");
    });

    // =====================================
    // UNIT TEST HITUNG SUARA
    // =====================================

    test("Unit Test Hitung Suara", () => {

        const app = new SistemVoting();

        app.tambahKandidat("Kandidat B");

        app.daftarKandidat[0].jumlahSuara = 5;

        expect(
            app.hitungHasil()[0].jumlahSuara
        ).toBe(5);

        console.log("Unit Test Hitung Suara: PASS");
    });

    // =====================================
    // INTEGRATION TEST
    // =====================================

    test("Integration Test E-Voting", () => {

        const app = new SistemVoting();

        // Registrasi kandidat
        app.tambahKandidat("Rafli");

        // Registrasi pemilih
        app.tambahPemilih("Arya");

        // Voting
        app.voting(1, "Rafli");

        // Cek hasil
        expect(
            app.hitungHasil()[0].jumlahSuara
        ).toBe(1);

        console.log(
            "Integration Test E-Voting: PASS"
        );
    });

});
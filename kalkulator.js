// Fariz Aulia Ramadhan - 202432065 //
window.onload = function () {

    alert("Selamat datang di Kalkulator Nilai Semester");
};

function hitungNilaiAkhir(tugas, uts, uas){

    return (tugas * 0.3) +
           (uts * 0.3) +
           (uas * 0.4);
}

function tentukanGrade(nilai){

    if(nilai >= 80) return "A";
    if(nilai >= 70) return "B";
    if(nilai >= 60) return "C";
    if(nilai >= 50) return "D";

    return "E";
}

function validasiInput(nilai,nama){

    if(nilai === "")
        return nama + " tidak boleh kosong";

    if(isNaN(nilai))
        return nama + " harus berupa angka";

    if(nilai < 0 || nilai > 100)
        return nama + " harus antara 0-100";

    return null;
}

document
.getElementById("btnHitung")
.addEventListener("click",function(){

    let tugas =
        document.getElementById("tugas").value;

    let uts =
        document.getElementById("uts").value;

    let uas =
        document.getElementById("uas").value;

    console.log(
        "Input:",
        tugas,
        uts,
        uas
    );

    let error =
        validasiInput(tugas,"Nilai Tugas") ||
        validasiInput(uts,"Nilai UTS") ||
        validasiInput(uas,"Nilai UAS");

    let errorBox =
        document.getElementById("errorBox");

    if(error){

        errorBox.style.display="block";
        errorBox.innerHTML=error;

        return;
    }

    errorBox.style.display="none";

    let nilai =
        hitungNilaiAkhir(
            Number(tugas),
            Number(uts),
            Number(uas)
        );

    let grade =
        tentukanGrade(nilai);

    console.log(
        "Nilai Akhir:",
        nilai,
        "Grade:",
        grade
    );

    document
    .getElementById("nilaiAkhir")
    .innerHTML =
    nilai.toFixed(2);

    document
    .getElementById("grade")
    .innerHTML =
    grade;

    let hasil =
        document.getElementById("hasil");

    hasil.className =
        "hasil-box grade-" + grade;

    hasil.style.display="block";
});
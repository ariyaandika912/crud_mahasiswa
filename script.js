function validasiForm(){

    let nim = document.getElementById('nim').value;
    let nama = document.getElementById('nama').value;
    let jurusan = document.getElementById('jurusan').value;
    let foto = document.getElementById('foto');

    if(nim == "" || nama == "" || jurusan == ""){
        alert("Semua field wajib diisi!");
        return false;
    }

    if(foto.files.length > 0){

        let file = foto.files[0];

        let allowed = ['image/jpeg','image/png','image/jpg'];

        if(!allowed.includes(file.type)){
            alert("File harus berupa gambar!");
            return false;
        }

        if(file.size > 2 * 1024 * 1024){
            alert("Ukuran file maksimal 2 MB!");
            return false;
        }
    }

    return true;
}

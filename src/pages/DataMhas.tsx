import { mahasiswa } from "../data/mahasisawa.tsx";

export default function DataMhs() {
  return (
    <>
      <h1>Page Data Mahasiswa</h1>
      <table border={1} cellPadding={8} style={{ marginTop: "10px" }}>
        <thead>
          <tr>
            <td>NIM</td>
            <td>Nama</td>
            <td>Jurusan</td>
          </tr>
        </thead>
        <tbody>
          {mahasiswa.map((mhs) => (
            <tr key={mhs.id}>
              <td>{mhs.nim}</td>
              <td>{mhs.nama}</td>
              <td>{mhs.prodi}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </>
  );
}

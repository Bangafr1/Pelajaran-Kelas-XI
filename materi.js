var B=function(t,ps){
var s="<div class=box><h4>"+t+"</h4>";
ps.forEach(function(p){s+="<p>"+p+"</p>";});
return s+"</div>";
};
var M=function(t){
return "<span class=merah>"+t+"</span>";
};
var H=function(t){
return "<span class=hijau>"+t+"</span>";
};
var DATA={
ekonomi:{t:"📊 BUPENA Ekonomi",
c:"6 Bab • Komplit",w:"#ff9800",isi:
B("Bab 1: Badan Usaha — Komplit",[
M("Pengertian")+": Kesatuan yuridis & ekonomis cari untung dengan produksi barang/jasa.",
M("BUMN")+": Milik negara, modal APBN. Tujuan: untung + pelayanan publik. Contoh: PLN, Pertamina, Telkom, Garuda, Mandiri, BRI.",
M("BUMS")+": Milik swasta. Tujuan utama cari untung. Contoh: Djarum, Indofood, Astra, Gojek.",
M("BUMD")+": Milik pemda. Contoh: Bank BJB, Bank Jatim, PDAM. Tujuan: PAD + pelayanan daerah.",
M("Koperasi")+": Milik anggota, asas kekeluargaan, UU 25/1992. Prinsip: sukarela, 1 anggota 1 suara, SHU dibagi sesuai jasa. Jenis: Simpan Pinjam, Konsumsi, Produksi, Jasa.",
M("PT")+": Modal dibagi saham. Tanggung jawab terbatas sebesar saham. Dipimpin direksi + komisaris.",
M("CV")+": Sekutu Aktif (urus + tanggung jawab tidak terbatas) + Sekutu Pasif (hanya modal, tanggung jawab terbatas).",
M("Firma")+": Semua sekutu aktif, semua tanggung jawab tidak terbatas termasuk harta pribadi.",
H("Trik")+": BUMN=Negara, BUMS=Swasta, BUMD=Daerah. Soal 'SHU' → Koperasi. Soal 'saham' → PT."
])
+B("Bab 2: Pendapatan Nasional — Komplit",[
M("Pengertian")+": Total nilai barang & jasa AKHIR negara dalam 1 tahun. Bukan total semua transaksi, biar ga double hitung.",
M("Manfaat")+": 1) Ukur kemakmuran, 2) Bandingkan antar negara, 3) Dasar bikin APBN, 4) Lihat struktur ekonomi.",
M("GDP")+": Nilai barang/jasa DI DALAM negeri, siapapun yang buat. Pabrik Toyota di Indonesia masuk GDP Indonesia walau pemiliknya Jepang.",
M("GNP")+": Nilai barang/jasa oleh WARGA NEGARA, dimanapun berada. TKI di Arab masuk GNP Indonesia.",
H("Rumus")+": GNP = GDP - Pendapatan Neto Luar Negeri. NNP = GNP - Penyusutan. NNI = NNP - Pajak Tidak Langsung + Subsidi.",
M("PI & DI")+": PI = NNI - (Laba ditahan + Iuran Jamsos + Pajak Perusahaan) + Transfer. DI = PI - Pajak Langsung.",
H("Per Kapita")+": Pendapatan Nasional / Jumlah Penduduk. Contoh: 10 Triliun / 200 juta = 50.000.",
M("Metode")+": 1) Produksi, 2) Pendapatan (upah+sewa+bunga+laba), 3) Pengeluaran (C+I+G+X-M).",
H("Contoh Soal")+": GDP 500, WNA di dalam 50, WNI di luar 30 → GNP = 500-(50-30)=480."
])
+B("Bab 3: Pertumbuhan & Pembangunan — Komplit",[
M("Pertumbuhan")+": Kenaikan produksi / GDP riil. Fokus: KUANTITAS.",
M("Pembangunan")+": Pertumbuhan + kualitas hidup: pendidikan, kesehatan, kemiskinan turun, pemerataan. Fokus: KUALITAS + KUANTITAS.",
M("Faktor")+": SDA, SDM terampil, modal, teknologi, kewirausahaan, stabilitas politik.",
M("Negara Maju")+": Per kapita tinggi (>$13.000), pengangguran rendah, teknologi maju, harapan hidup tinggi, industri dominan.",
M("Negara Berkembang")+": Per kapita rendah-menengah, pengangguran tinggi, masih bergantung pertanian. Indonesia masih berkembang.",
M("Teori")+": Adam Smith (SDA+SDM+modal), Harrod-Domar (investasi & tabungan), Schumpeter (inovasi), Rostow (5 tahap: tradisional → lepas landas → kedewasaan → konsumsi massal).",
M("Dampak")+": Positif: lapangan kerja nambah. Negatif: kesenjangan kaya-miskin, lingkungan rusak.",
H("Trik")+": 'Kualitas hidup naik' → Pembangunan. 'GDP naik 5%' → Pertumbuhan."
])
+B("Bab 4: Ketenagakerjaan — Komplit",[
M("Tenaga Kerja")+": Penduduk 15-64 tahun siap bekerja.",
M("Angkatan Kerja")+": Yang BEKERJA + yang SEDANG CARI KERJA. Bukan angkatan: pelajar, ibu rumah tangga yang ga cari kerja, pensiunan.",
M("Pengangguran Terbuka")+": Tidak bekerja DAN aktif cari kerja. Ini yang dihitung BPS.",
M("Terselubung")+": Bekerja tapi tidak produktif. Contoh: 10 orang di sawah padahal cukup 5 orang.",
M("Struktural")+": Skill tidak sesuai lowongan. Solusi: pelatihan / vokasi.",
M("Musiman")+": Karena musim. Contoh: petani saat paceklik.",
M("Friksional")+": Baru lulus / baru resign, lagi cari yang lebih cocok. Wajar & sementara.",
M("Siklikal")+": Karena resesi, banyak PHK. Contoh: saat Covid.",
M("Teknologi")+": Mesin/robot gantikan manusia. Contoh: kasir diganti self-checkout.",
M("Cara Atasi")+": Pendidikan & BLK, wirausaha / UMKM, investasi padat karya, transmigrasi, info lowongan merata.",
H("Rumus TPT")+": TPT = (Pengangguran / Angkatan Kerja) x 100%."
])
+B("Bab 5: Inflasi — Komplit",[
M("Pengertian")+": Kenaikan harga barang/jasa secara UMUM & TERUS MENERUS. Diukur pakai IHK.",
M("Ringan")+": <10%/tahun, masih aman. Sedang: 10-30%. Berat: 30-100%. Hiper: >100%. Contoh: Zimbabwe.",
M("Demand Pull")+": Permintaan > penawaran. Contoh: Lebaran, semua beli baju + makanan, stok habis, harga naik.",
M("Cost Push")+": Biaya produksi naik. Contoh: BBM naik → ongkos kirim naik → harga barang naik.",
M("Inflasi Impor")+": Harga barang impor naik karena rupiah melemah / harga dunia naik.",
M("Dampak")+": Positif (ringan): produsen untung. Negatif: daya beli turun, tabungan tergerus, miskin makin miskin.",
M("Atasi")+": Moneter: BI naikin suku bunga, jual SBI, naikin GWM. Fiskal: naikin pajak, kurangi belanja. Riil: tambah produksi, operasi pasar.",
H("Contoh")+": Dulu seblak 5rb, sekarang 10rb, gaji tetap → daya beli turun 50%."
])
+B("Bab 6: Moneter & Fiskal — Komplit",[
M("Moneter")+": Kebijakan Bank Indonesia untuk atur jumlah uang beredar. Tujuan: jaga inflasi & stabilkan rupiah.",
M("Instrumen")+": 1) Operasi Pasar Terbuka (jual/beli SBI), 2) Fasilitas Diskonto, 3) GWM, 4) Himbauan Moral, 5) BI Rate.",
M("Kontraktif")+": Saat inflasi: Naikin suku bunga, Jual SBI, Naikin GWM → uang berkurang, harga turun.",
M("Ekspansif")+": Saat pengangguran: Turunin suku bunga, Beli SBI, Turunin GWM → uang nambah.",
M("Fiskal")+": Kebijakan PEMERINTAH lewat APBN: pajak & belanja negara.",
M("Instrumen Fiskal")+": Pajak (PPh, PPN, PBB), Belanja Negara, Subsidi, Utang Negara.",
M("Fiskal Kontraktif / Ekspansif")+": Kontraktif saat inflasi: Naikin pajak, Kurangi belanja. Ekspansif saat pengangguran: Turunin pajak, Naikin belanja.",
M("APBN")+": Anggaran Pendapatan & Belanja Negara. Sumber: Pajak 80%+, PNBP, Hibah. Defisit: Belanja > Pendapatan → utang.",
H("Trik")+": Moneter = BI. Fiskal = Pemerintah. Kontraktif = Kencangkan (inflasi). Ekspansif = Longgarkan (pengangguran)."
])},
fisika:{t:"⚛️ BUPENA Fisika",
c:"6 Bab • Komplit",w:"#009688",isi:
B("Bab 1: Gerak Lurus — Komplit",[
M("Jarak")+": Panjang total lintasan. Skalar. Contoh: lari keliling lapangan 400m → jarak 400m.",
M("Perpindahan")+": Awal ke akhir + arah. Vektor. Lari keliling balik ke awal → perpindahan 0 walau jarak 400m.",
M("Kelajuan / Kecepatan")+": Kelajuan = Jarak/waktu. Kecepatan = Perpindahan/waktu (ada arah). Percepatan = Perubahan kecepatan/waktu.",
H("GLB")+": Kecepatan TETAP, a=0. s = v x t. Contoh: mobil di tol 60 km/jam stabil.",
H("GLBB")+": Percepatan TETAP. v = v0 + a.t | s = v0.t + 1/2 a.t² | v² = v0² + 2.a.s.",
M("Jatuh Bebas")+": v0=0, a=g=10. v=g.t, h=1/2 g.t², v²=2.g.h.",
M("Vertikal Ke Atas")+": v0 ke atas, a=-g. Di titik tertinggi v=0. Waktu naik=v0/g. Tinggi maks=v0²/2g.",
H("Contoh")+": v0=0, a=2, t=5 → v=10 m/s, s=25 m. Wajib hafal 3 rumus GLBB!"
])
+B("Bab 2: Parabola & Melingkar — Komplit",[
M("Parabola")+": Gabungan GLB (sumbu X) + GLBB (sumbu Y, gravitasi). Contoh: tendangan bola, lompat jauh.",
M("Sumbu X")+": GLB, vx=v0.cos sudut, TETAP. Jarak X=vx x t.",
M("Sumbu Y")+": GLBB, vy=v0.sin sudut - g.t. Di titik tertinggi vy=0.",
H("Titik Tertinggi")+": t naik=v0.sin sudut/g. H maks=(v0² sin² sudut)/2g.",
H("Jarak Terjauh")+": X maks=(v0² sin 2 sudut)/g. Terjauh saat sudut 45°. Sudut 30° dan 60° jaraknya sama!",
M("Melingkar")+": Kelajuan TETAP, kecepatan BERUBAH (arah berubah). Contoh: kipas, jarum jam.",
M("Periode & Frekuensi")+": T=waktu 1 putaran. f=jumlah putaran/detik. f=1/T.",
H("Rumus")+": ω=2πf=2π/T=v/r. v=ω x r. a=v²/r=ω²r. F=m v²/r.",
H("Trik")+": r digedein 2x, v tetap → a jadi setengah. v digedein 2x → a jadi 4x!"
])
+B("Bab 3: Hukum Newton — Komplit",[
M("Gaya")+": Tarikan/dorongan yang ubah gerak. Satuan Newton (N). Alat: dinamometer.",
M("Gaya Berat")+": W=m x g, arah ke bawah. Gaya Normal: dari permukaan, tegak lurus. Di lantai datar diam, N=W.",
M("Gaya Gesek")+": f=μ x N, melawan gerak. Statis (diam) > Kinetis (bergerak).",
H("Hukum I")+": ΣF=0 → diam tetap diam, bergerak tetap GLB. Contoh: penumpang tersentak ke belakang saat bus tiba-tiba jalan.",
H("Hukum II")+": ΣF=m x a. Contoh: dorong mobil mogok sendirian berat, bareng-bareng enteng.",
H("Hukum III")+": F aksi = -F reaksi, beda benda. Contoh: roket sembur gas ke bawah, roket ke atas.",
M("Aplikasi")+": Sabuk pengaman & airbag (Hukum I), Roket (Hukum III), Tarik tambang (Hukum II).",
H("Contoh")+": m=2 kg, F=10 N → a=5 m/s². Massa 2x → percepatan setengah."
])
+B("Bab 4: Usaha, Energi & Daya — Komplit",[
M("Usaha")+": Gaya yang menyebabkan perpindahan. Kalau benda ga pindah → W=0. Dorong tembok tapi ga geser → W=0 walau capek!",
H("Rumus")+": W=F x s x cos θ. θ=0 → W=F x s. θ=90° → W=0. Bawa tas jalan datar → usaha gaya angkat=0.",
M("Energi")+": Kemampuan untuk usaha. Satuan Joule. Bentuk: kinetik, potensial, panas, listrik, kimia.",
H("EK")+": EK=1/2 m v². Kecepatan naik 2x → EK naik 4x! Mobil 100 km/jam remnya lebih jauh dari 50 km/jam.",
H("EP")+": EP=m g h. Makin tinggi, EP makin gede. Contoh: air bendungan, buah di pohon.",
M("EM")+": EM=EK+EP. Tanpa gesekan, EM TETAP. Ayunan: di atas EP gede EK kecil, di bawah sebaliknya.",
H("Daya")+": P=W/t=F x v. Satuan Watt. 1 HP=746 Watt.",
M("Efisiensi")+": (Energi keluar / Energi masuk) x 100%. Ga ada mesin 100% karena ada panas terbuang.",
H("Hubungan")+": W=ΔEK = EK akhir - EK awal."
])
+B("Bab 5: Momentum & Impuls — Komplit",[
M("Momentum")+": p=m x v. Vektor. Makin gede massa & kecepatan, makin susah diberhentikan.",
M("Impuls")+": I=F x Δt = Δp. Gaya besar sebentar = gaya kecil lama, efeknya bisa sama.",
H("Kekekalan")+": Tanpa gaya luar, momentum total sebelum = sesudah. p1+p2 = p1'+p2'.",
M("Lenting Sempurna (e=1)"+": Momentum kekal + EK kekal. Contoh ideal: bola bilyar.",
M("Lenting Sebagian (0<e<1)"+": Momentum kekal, EK berkurang (jadi panas/bunyi). Bola basket dipantulkan, pantulannya makin pendek.",
M("Tidak Lenting (e=0)"+": Setelah tumbukan nempel jadi 1, bergerak bareng. Contoh: peluru nempel di balok. m1v1+m2v2=(m1+m2)v'.",
M("Aplikasi")+": Airbag & helm: perlama Δt → F kecil → cedera berkurang. Roket: sembur gas ke bawah, roket ke atas.",
H("Contoh")+": Bola 0,5 kg, v=4 → p=2. Gaya 10 N selama 0,2 detik → I=2 Ns."
])
+B("Bab 6: Fluida — Komplit",[
M("Fluida")+": Zat yang bisa mengalir: cair & gas.",
H("Tekanan")+": P=F/A. Satuan Pascal (Pa). Makin kecil luas, makin gede tekanan. Pisau tajam gampang motong.",
H("Hidrostatis")+": Ph=ρ x g x h. ρ air=1000. Makin dalam, tekanan makin gede. Telinga sakit saat nyelam dalam.",
M("Atmosfer")+": ±1 atm = 76 cmHg = 101.325 Pa. Makin tinggi, tekanan makin kecil. Di gunung, air mendidih <100°C.",
M("Pascal")+": Tekanan ke fluida tertutup diteruskan SAMA BESAR. F1/A1=F2/A2. Dongkrak hidrolik: gaya kecil bisa angkat mobil!",
M("Archimedes")+": Fa=ρ x g x Vcelup. Kapal besi bisa ngapung karena volumenya gede. Balon udara.",
M("Tenggelam/Melayang/Mengapung")+": Tenggelam: ρ benda > ρ fluida. Melayang: =. Mengapung: <.",
H("Debit")+": Q=V/t=A x v. Satuan m³/s.",
M("Bernoulli")+": Makin cepat fluida, makin kecil tekanannya. Sayap pesawat: udara atas lebih cepat → tekanan kecil → terangkat.",
H("Trik")+": Dongkrak → Pascal. Kapal → Archimedes. Kedalaman → Ph=ρgh."
])},
kimia:{t:"🧪 BUPENA Kimia",
c:"8 Bab • Komplit",w:"#ff5722",isi:
B("Bab 1: Struktur Atom — Komplit",[
M("Dalton")+": Atom seperti bola pejal tidak bisa dibagi. Kelemahan: ternyata ada elektron, proton, neutron.",
M("Thomson")+": Roti kismis: bola positif + elektron tersebar. Temukan elektron lewat tabung sinar katoda.",
M("Rutherford")+": Inti kecil positif, elektron mengorbit jauh. Percobaan hamburan alfa ke emas: sebagian besar tembus, sedikit mental → atom sebagian besar ruang kosong.",
M("Bohr")+": Elektron di kulit tertentu, energinya tetap. Cocok untuk hidrogen, gagal untuk atom besar.",
M("Kuantum")+": Elektron tidak bisa dipastikan posisinya, hanya kemungkinan (orbital). s (bola), p (balon 8), d, f.",
M("Partikel")+": Proton +1, massa 1, di inti. Neutron 0, massa 1, di inti. Elektron -1, massa ~0, di kulit. Atom netral: proton=elektron.",
M("Nomor Atom & Massa")+": Z=proton. A=proton+neutron. Contoh: C-12: proton 6, neutron 6.",
M("Isotop / Isobar / Isoton")+": Isotop: Proton SAMA, massa BEDA (C-12 & C-14). Isobar: Massa SAMA, atom BEDA (Ar-40 & Ca-40). Isoton: Neutron SAMA (C-13 & N-14).",
H("Trik")+": Isotop=p sama, Isobar=A sama, Isoton=n sama."
])
+B("Bab 2: Sistem Periodik — Komplit",[
M("Golongan")+": Kolom vertikal (1-18). Segolongan: valensi SAMA → sifat mirip. IA (alkali): Li, Na, K - valensi 1, sangat reaktif, lunak, disimpan di minyak.",
M("Periode")+": Baris horizontal (1-7). Seperiode: jumlah kulit SAMA. Periode 3: Na, Mg, Al, Si, P, S, Cl, Ar - semua 3 kulit.",
M("Logam")+": Kiri + tengah bawah. Mengkilap, penghantar panas/listrik, mudah ditempa, lepas elektron (jadi +).",
M("Nonlogam")+": Kanan atas. Tidak mengkilap, isolator, tangkap elektron (jadi -).",
M("Gas Mulia")+": He, Ne, Ar, Kr, Xe, Rn. Kulit penuh (8, kecuali He 2) → sangat stabil, susah bereaksi.",
M("Halogen")+": F, Cl, Br, I. Valensi 7, sangat reaktif, suka tangkap 1 elektron. Cl untuk kaporit, F untuk pasta gigi.",
M("Jari-jari")+": Kiri→Kanan MENGECIL. Atas→Bawah MEMBESAR. Terbesar: Fr, Terkecil: He.",
M("Energi Ionisasi")+": Energi untuk lepas elektron. Kiri→Kanan NAIK. Atas→Bawah TURUN. Terbesar: He, Terkecil: Cs.",
M("Keelektronegatifan")+": Kemampuan tarik elektron. Kiri→Kanan NAIK. Atas→Bawah TURUN. Terbesar: Fluor (4,0).",
H("Trik")+": Paling reaktif logam → kiri bawah (Cs). Paling reaktif nonlogam → kanan atas (F)."
])
+B("Bab 3: Ikatan Kimia — Komplit",[
M("Ion")+": Serah terima elektron. Logam (+) + Nonlogam (-) → tarik-menarik. Contoh: NaCl, MgO. Ciri: titik leleh tinggi, keras, lelehan/larutan hantar listrik.",
M("Kovalen")+": Berbagi elektron. Nonlogam + Nonlogam. Contoh: H2O, CO2, CH4. Ciri: titik leleh rendah, tidak hantar listrik.",
M("Tunggal / Rangkap")+": Tunggal: 1 pasang (H-H). Rangkap 2: 2 pasang (O=O). Rangkap 3: 3 pasang (N≡N). Makin banyak rangkap, makin kuat & pendek.",
M("Koordinasi")+": 1 atom sumbang 2 elektron. Contoh: NH4+, H3O+.",
M("Logam")+": Elektron jadi 'lautan elektron' bebas. Makanya logam hantar listrik & bisa ditempa.",
M("Hidrogen")+": H yang terikat F/O/N tertarik ke F/O/N molekul lain. Bikin air titik didih tinggi, es mengapung, DNA nempel. Contoh: H2O, HF.",
M("Bentuk Molekul")+": 2 pasang: linear (CO2). 3: trigonal planar (BF3). 4: tetrahedral (CH4). 3 ikatan+1 bebas: piramida (NH3). 2+2 bebas: bengkok (H2O).",
M("Polar")+": Polar: ada kutub +/-, contoh H2O (bengkok). Nonpolar: simetris, contoh CO2, CH4. Like dissolves like: minyak (nonpolar) ga larut di air (polar).",
H("Trik")+": Logam+Nonlogam=Ion. Nonlogam+Nonlogam=Kovalen. Logam+Logam=Logam."
])
+B("Bab 4: Elektrolit — Komplit",[
M("Elektrolit")+": Larutan yang hantar listrik karena ada ion bebas. Ciri: lampu menyala, ada gelembung.",
M("Kuat")+": Terionisasi SEMPURNA (100%). Lampu terang. Contoh: HCl, H2SO4, NaOH, NaCl, KCl.",
M("Lemah")+": Terionisasi SEBAGIAN. Lampu redup. Contoh: CH3COOH (cuka), NH4OH, H2CO3.",
M("Non")+": Tidak terionisasi, ga ada ion. Lampu mati. Contoh: gula, urea, alkohol, glukosa.",
M("Derajat Ionisasi")+": α = yang terionisasi / awal. Kuat α=1. Lemah 0<α<1. Non α=0.",
M("Aplikasi")+": Aki pakai H2SO4. Infus pakai NaCl. Tubuh butuh Na+, K+, Ca2+ untuk saraf & otot.",
H("Trik")+": Terang=Kuat. Redup=Lemah. Mati=Non. Gula & urea selalu Non. HCl & NaCl selalu Kuat. Cuka selalu Lemah."
])
+B("Bab 5: Redoks — Komplit",[
M("Biloks")+": Aturan: Unsur bebas=0. O=-2 (kecuali peroksida -1). H=+1 (kecuali hidrida -1). IA=+1, IIA=+2, Al=+3. Jumlah biloks senyawa netral=0, ion=muatannya.",
M("Oksidasi")+": Naik biloks, lepas elektron. Contoh: Fe → Fe2+ + 2e- (0 ke +2).",
M("Reduksi")+": Turun biloks, tangkap elektron. Contoh: Cu2+ + 2e- → Cu (+2 ke 0).",
M("Oksidator")+": Menyebabkan oksidasi, dirinya TEREDUKSI. Contoh: KMnO4, K2Cr2O7, O2. Biloksnya turun.",
M("Reduktor")+": Menyebabkan reduksi, dirinya TEROKSIDASI. Contoh: C, H2, CO, Fe. Biloksnya naik.",
M("Autoredoks")+": 1 zat jadi oksidator sekaligus reduktor. Contoh: Cl2 + H2O → HCl + HClO. Cl2 (0) jadi -1 dan +1.",
M("Dalam Kehidupan")+": Karat besi, Pembakaran, Fotosintesis, Respirasi, Baterai/Aki, Pemurnian logam.",
H("Trik")+": Oksidasi=Naik. Reduksi=Turun. Oksidator=dirinya turun. Reduktor=dirinya naik."
])
+B("Bab 6: Stoikiometri — Komplit",[
M("Mol")+": 1 mol = 6,02 x 10²³ partikel (Avogadro).",
H("Rumus")+": mol = massa / Mr. Partikel = mol x 6,02 x 10²³. Volume STP (0°C, 1 atm) = mol x 22,4 L. RTP = mol x 24,4 L.",
H("Molaritas")+": M = mol / Volume (L). Pengenceran: M1 x V1 = M2 x V2.",
M("Pereaksi Pembatas")+": Yang habis duluan, menentukan produk. Bagi mol masing-masing dengan koefisien, yang paling kecil itu pembatas.",
M("Kadar")+": % massa = (massa zat / massa campuran) x 100%.",
M("Rumus Empiris & Molekul")+": Empiris = perbandingan paling sederhana. Molekul = kelipatan empiris. Contoh: Empiris CH2O, Mr 180 → Molekul C6H12O6.",
H("Contoh")+": 10g CaCO3 (Mr=100) → mol 0,1. CO2 yang dihasilkan 0,1 mol = 2,24 L di STP."
])
+B("Bab 7: Termokimia — Komplit",[
M("Termokimia")+": Panas dalam reaksi. Sistem = yang diteliti. Lingkungan = sekitarnya.",
M("Eksoterm")+": Melepas panas, lingkungan jadi panas. ΔH NEGATIF (-). Contoh: pembakaran, respirasi, kapur+air. Wadah terasa panas.",
M("Endoterm")+": Menyerap panas, lingkungan jadi dingin. ΔH POSITIF (+). Contoh: es mencair, fotosintesis, cold pack. Wadah terasa dingin.",
M("Entalpi")+": ΔH = H produk - H reaktan.",
M("Kalorimeter")+": Alat ukur kalor. q = m x c x ΔT. c air=4,18 J/g°C.",
M("Hukum Hess")+": ΔH total tidak tergantung jalannya, hanya awal & akhir. ΔH total = jumlah ΔH tahap.",
H("Rumus ΔH")+": ΔH = Σ ΔHf produk - Σ ΔHf reaktan (kalikan koefisien!).",
M("ΔH dari Energi Ikatan")+": ΔH = Σ energi yang diputus (reaktan) - Σ energi yang dibentuk (produk).",
H("Trik")+": Eksoterm = Keluar panas, ΔH (-). Endoterm = Masuk panas, ΔH (+)."
])
+B("Bab 8: Laju & Kesetimbangan — Komplit",[
M("Laju")+": Kecepatan berkurangnya pereaksi / bertambahnya produk. v = -Δ[reaktan]/Δt = +Δ[produk]/Δt.",
M("Konsentrasi")+": Makin pekat, tumbukan makin sering → laju makin cepat. Paku di HCl pekat lebih cepat habis.",
M("Suhu")+": Naik 10°C → laju naik 2x. Karena energi kinetik naik. Makanan di kulkas awet.",
M("Luas Permukaan")+": Makin halus, luas makin gede → laju makin cepat. Serbuk kayu lebih cepat terbakar dari gelondongan.",
M("Katalis")+": Mempercepat TANPA ikut bereaksi. Cara: turunkan energi aktivasi. Contoh: enzim katalase, ragi.",
M("Teori Tumbukan")+": Reaksi terjadi kalau tumbukan dengan energi ≥ aktivasi dan arah tepat.",
M("Kesetimbangan")+": Laju maju = mundur, konsentrasi tidak berubah (tapi reaksi tetap jalan, dinamis). Hanya reaksi bolak-balik.",
M("Kc")+": Kc = [produk]^koef / [reaktan]^koef. Kc besar → produk banyak (ke kanan).",
M("Le Chatelier")+": Jika diganggu, sistem bergeser melawan gangguan. Tambah reaktan → ke kanan. Naik suhu → ke endoterm. Naik tekanan → ke mol gas lebih kecil.",
H("Trik")+": Suhu naik 30°C (3x10) → laju 2³ = 8x. Jangan salah pangkat!"
])},
matematika:{t:"🔢 BUPENA Matematika",
c:"6 Bab • Komplit",w:"#f5a623",isi:
B("Bab 1: Fungsi — Komplit",[
M("Fungsi")+": Relasi yang memasangkan SETIAP domain ke TEPAT 1 kodomain. Contoh: f(x)=2x+1 adalah fungsi.",
M("Jenis")+": Injektif (satu-satu), Surjektif (onto, semua kodomain kebagian), Bijektif (keduanya → punya invers).",
H("Komposisi")+": (f o g)(x)=f(g(x)). Kerjakan DALAM dulu (g), baru luar (f). TIDAK komutatif: f o g ≠ g o f.",
H("Contoh")+": f(x)=2x+1, g(x)=x². (f o g)=2x²+1. (g o f)=(2x+1)²=4x²+4x+1. Beda!",
M("Invers")+": Kebalikan. Syarat: bijektif. Cara: y=f(x) → ubah jadi x=... (dalam y) → ganti x↔y.",
H("Rumus Cepat")+": Jika f(x)=(ax+b)/(cx+d), maka f⁻¹(x)=(-dx+b)/(cx-a).",
M("Invers Komposisi")+": (f o g)⁻¹ = g⁻¹ o f⁻¹ (dibalik!). Grafik f dan f⁻¹ simetris terhadap y=x.",
H("Trik")+": Soal (f o g)(2): cari g(2) dulu, baru masukin ke f. Lebih cepat!"
])
+B("Bab 2: Lingkaran — Komplit",[
H("Pusat (0,0)"+": x²+y²=r². Contoh: x²+y²=25 → pusat (0,0), r=5.",
H("Pusat (a,b)"+": (x-a)²+(y-b)²=r². Contoh: (x-2)²+(y+3)²=16 → pusat (2,-3), r=4. Hati-hati tanda!",
H("Umum")+": x²+y²+Ax+By+C=0. Pusat=(-A/2,-B/2). r=√((A/2)²+(B/2)²-C).",
M("Kedudukan Titik")+": Substitusi titik, bandingkan dengan r². <r² di dalam, =r² di lingkaran, >r² di luar.",
M("Kedudukan Garis")+": Hitung jarak pusat ke garis (d). d<r memotong 2 titik, d=r menyinggung, d>r tidak memotong.",
M("Garis Singgung")+": Lewat titik di lingkaran: xx1+yy1=r² (pusat 0,0). Dengan gradien m: y=mx ± r√(m²+1). Dari luar: ada 2 garis singgung.",
H("Contoh")+": Pusat (3,4), r=5, titik (6,8) → jarak=5=r → di lingkaran."
])
+B("Bab 3: Statistika — Komplit",[
H("Mean")+": Σx/n. Data kelompok: Σ(f.x)/Σf. Gabungan: (n1.x1+n2.x2)/(n1+n2).",
M("Median")+": Urutkan dulu! n ganjil: data ke-(n+1)/2. n genap: rata-rata 2 tengah. Kelompok: Me=Tb+p*((n/2-F)/f).",
M("Modus")+": PALING SERING muncul. Kelompok: Mo=Tb+p*(d1/(d1+d2)). Bisa lebih dari 1 (bimodal).",
M("Kuartil")+": Q1=25%, Q2=median=50%, Q3=75%. Desil=bagi 10, Persentil=bagi 100.",
H("Jangkauan")+": R=terbesar-terkecil. Hamparan H=Q3-Q1. Simpangan Kuartil Qd=1/2(Q3-Q1).",
H("Varians")+": Varians s²=Σ(x-mean)²/n. Simpangan baku s=√varians. Makin kecil s, data makin seragam.",
M("Histogram & Ogive")+": Histogram=diagram batang data kelompok. Ogive=grafik frekuensi kumulatif. Median bisa dari ogive.",
M("Interpretasi")+": Mean sensitif terhadap outlier. Median lebih tahan. Kalau ada nilai 100 dan yang lain 5, mean gede, median tetap 5.",
H("Trik")+": Selalu urutkan dulu! Banyak salah median karena ga diurutkan."
])
+B("Bab 4: Peluang — Komplit",[
M("Ruang Sampel")+": Semua hasil yang mungkin. Dadu: n(S)=6. 2 koin: n(S)=4.",
H("Peluang")+": P(A)=n(A)/n(S). Nilai 0-1. P=0 mustahil, P=1 pasti. Contoh: dadu mata 6 = 1/6.",
H("Komplemen")+": P(A')=1-P(A). Contoh: bukan mata 6 = 5/6. Sering dipakai untuk soal 'paling sedikit 1'.",
M("Frekuensi Harapan")+": Fh=P(A) x n. Dadu 120x, harapan mata 6 = 1/6 x 120 = 20x.",
H("Gabungan - Lepas")+": P(A∪B)=P(A)+P(B). Contoh: dadu 1 atau 2 = 2/6.",
H("Gabungan - Tidak Lepas")+": P(A∪B)=P(A)+P(B)-P(A∩B). Contoh: kartu As atau merah: 4/52+26/52-2/52=28/52.",
H("Irisan - Bebas")+": P(A∩B)=P(A) x P(B). Contoh: 2 dadu mata 6 dan 6 = 1/36.",
H("Bersyarat")+": P(A|B)=P(A∩B)/P(B). Dadu diketahui genap, peluang mata 6 = 1/3.",
M("Permutasi vs Kombinasi")+": Permutasi=urutan penting (juara 1,2,3). Kombinasi=urutan tidak penting (pilih tim). Kata 'urutan/jabatan' → Permutasi. 'Pilih/tim' → Kombinasi.",
H("Contoh")+": Kotak 3 merah, 2 putih. Ambil 2 sekaligus, peluang keduanya merah = C(3,2)/C(5,2)=3/10."
])
+B("Bab 5: Polinomial — Komplit",[
M("Polinomial")+": a_n x^n + ... + a0. n=derajat. Contoh: 2x³+3x²-5x+1, derajat 3.",
M("Nilai")+": P(k)=substitusi x=k. Bisa pakai substitusi langsung atau Horner (lebih cepat).",
H("Teorema Sisa")+": Jika P(x) dibagi (x-k), sisa=P(k). Jika dibagi (ax-b), sisa=P(b/a). Jika dibagi (x-a)(x-b), sisa=px+q.",
H("Teorema Faktor")+": Jika P(k)=0, maka (x-k) adalah FAKTOR. Sebaliknya, jika (x-k) faktor, maka P(k)=0.",
M("Cari Akar")+": Coba faktor dari konstanta / koefisien utama. Contoh: P(x)=x²-5x+6, coba x=2 → 0 → (x-2) faktor. Bagi, dapat (x-3) → akar 2 dan 3.",
M("Jumlah & Hasil Kali Akar")+": ax²+bx+c=0: x1+x2=-b/a, x1.x2=c/a. Kubik: x1+x2+x3=-b/a, x1x2+x1x3+x2x3=c/a, x1x2x3=-d/a.",
M("Horner")+": Tulis koefisien, bawa turun, kali, tambah. Baris terakhir=sisa. Sangat cepat untuk ujian.",
H("Contoh")+": P(x)=x³-2x²+3x-4 dibagi (x-2): sisa=P(2)=2."
])
+B("Bab 6: Matriks — Komplit",[
M("Matriks")+": Susunan bilangan dalam baris & kolom. Ordo=baris x kolom. Elemen a_ij=baris i kolom j.",
M("Jenis")+": Persegi, Diagonal, Identitas (I, diagonal 1), Nol, Transpos (tukar baris-kolom), Simetris (A=A^T), Singular (det=0, ga punya invers).",
M("Penjumlahan")+": Ordo HARUS sama, jumlahkan seletak.",
M("Perkalian")+": Baris x Kolom. Syarat: kolom kiri = baris kanan. Hasil: baris kiri x kolom kanan. TIDAK komutatif: A x B ≠ B x A.",
H("Determinan 2x2")+": [[a,b],[c,d]] → det=a.d-b.c.",
H("Determinan 3x3")+": Pakai Sarrus (tambah 2 kolom, diagonal kanan - kiri) atau ekspansi kofaktor.",
H("Invers 2x2")+": A⁻¹=1/det x [[d,-b],[-c,a]]. Syarat: det≠0.",
M("Sifat Invers")+": A x A⁻¹=I. (A x B)⁻¹=B⁻¹ x A⁻¹ (dibalik!).",
M("Persamaan")+": A x X=B → X=A⁻¹ x B. X x A=B → X=B x A⁻¹. Jangan kebalik!",
H("Contoh")+": A=[[2,1],[3,4]], det=5, A⁻¹=1/5 [[4,-1],[-3,2]]."
])},
indonesia:{t:"📚 BUPENA Indonesia",
c:"5 Bab • Komplit",w:"#2196f3",isi:
B("Bab 1: Argumentasi — Komplit",[
M("Pengertian")+": Teks yang meyakinkan pembaca bahwa pendapat penulis benar, dengan bukti, data, dan alasan logis. Bukan sekadar ngotot, tapi ada data.",
M("Struktur")+": 1) Pendahuluan: latar + tesis. 2) Tubuh: argumen + bukti (data, fakta, contoh, kutipan ahli). 3) Simpulan: penegasan ulang + saran.",
M("Ciri")+": Ada pendapat, ada bukti, bahasa baku, logis, konjungsi: karena, sebab, oleh karena itu, jadi, berdasarkan data.",
M("Fakta")+": Bisa dibuktikan. Contoh: Indonesia merdeka 17 Agustus 1945. Penduduk 270 juta.",
M("Opini")+": Pendapat pribadi. Contoh: Menurut saya, belajar pagi lebih efektif.",
M("Jenis Argumen")+": Sebab-akibat, contoh, otoritas (kata ahli), perbandingan, definisi.",
H("Trik")+": 'Mana yang fakta?' cari yang ada angka/tanggal dan bisa dibuktikan. 'Simpulan?' cari kalimat terakhir yang mengulang tesis."
])
+B("Bab 2: Cerpen — Komplit",[
M("Pengertian")+": Cerita pendek, 1 konflik, 1 tokoh utama, 1 peristiwa, selesai dibaca sekali duduk (<10.000 kata).",
M("Unsur Intrinsik")+": 1) Tema, 2) Tokoh & Penokohan (protagonis baik, antagonis jahat, tritagonis penengah), 3) Alur (maju/mundur/campuran), 4) Latar (tempat, waktu, suasana), 5) Sudut Pandang (aku/dia), 6) Amanat, 7) Gaya Bahasa.",
M("Unsur Ekstrinsik")+": Latar belakang pengarang, kondisi sosial-budaya, nilai agama, ekonomi, politik saat ditulis.",
M("Alur")+": Maju: urut awal-akhir. Mundur: mulai dari akhir/tengah lalu flashback. Campuran: gabungan.",
H("Trik")+": Tentukan tema → tokoh → alur → latar → amanat. Cari bukti kalimatnya."
])
+B("Bab 3: Negosiasi — Komplit",[
M("Pengertian")+": Tawar-menawar untuk capai kesepakatan yang menguntungkan kedua belah pihak (win-win). Bukan menang-kalah.",
M("Struktur")+": 1) Orientasi: salam, perkenalan. 2) Pengajuan: tawar-menawar. 3) Penawaran: tawaran balik. 4) Persetujuan: deal.",
M("Ciri")+": Ada 2 pihak, ada beda kepentingan, ada tawar-menawar, ada kesepakatan, bahasa persuasif & sopan, ada angka/harga.",
M("Strategi")+": Jual: tawar tinggi dulu baru turun. Beli: tawar rendah dulu baru naik. Beri alasan, cari jalan tengah, jangan langsung terima tawaran pertama.",
M("Kalimat")+": 'Bagaimana kalau...', 'Saya bisa kasih harga segini kalau...', 'Itu sudah harga terbaik...'",
M("Contoh")+": Tawar harga di pasar, negosiasi gaji, negosiasi sewa kos.",
M("Beda dengan Debat")+": Debat=menang-kalah, siapa paling benar. Negosiasi=cari titik tengah, sama-sama untung.",
H("Trik")+": 'Mana kalimat negosiasi?' cari yang ada tawar-menawar / angka / penawaran."
])
+B("Bab 4: Biografi — Komplit",[
M("Biografi")+": Kisah hidup yang ditulis ORANG LAIN. Berdasarkan wawancara, dokumen. Ciri: orang ketiga (dia, beliau), objektif.",
M("Autobiografi")+": Kisah hidup yang ditulis SENDIRI oleh tokohnya. Ciri: orang pertama (aku, saya), subjektif, lebih personal.",
M("Struktur")+": 1) Orientasi: siapa, lahir kapan, dimana, keluarga. 2) Peristiwa Penting: perjalanan, perjuangan, karya, konflik. 3) Reorientasi: simpulan, pesan.",
M("Ciri Bahasa")+": Kata ganti orang, kata kerja lampau (telah, sudah, pernah), keterangan waktu (pada tahun..., ketika...).",
M("Nilai")+": Keteladanan, perjuangan, kerja keras, kejujuran, pantang menyerah.",
H("Trik")+": Biografi=orang lain yang nulis. Autobiografi=AUTO=sendiri."
])
+B("Bab 5: Karya Ilmiah — Komplit",[
M("Pengertian")+": Karangan berdasarkan penelitian, data, fakta, metode ilmiah. Ciri: baku, objektif, sistematis, tidak mengarang, ada sumber.",
M("Jenis")+": Makalah, Laporan Penelitian, Skripsi, Tesis, Disertasi, Artikel Jurnal.",
M("Struktur")+": 1) Pendahuluan: latar, rumusan masalah, tujuan, manfaat. 2) Kajian Pustaka: teori. 3) Metode: observasi, wawancara, angket, eksperimen. 4) Hasil & Pembahasan. 5) Simpulan & Saran. 6) Daftar Pustaka.",
M("Kutipan Langsung")+": Persis sama, pakai petik ('...'). Contoh: Menurut KBBI, 'bahasa adalah...'",
M("Kutipan Tidak Langsung")+": Parafrase / ditulis ulang dengan bahasa sendiri, tanpa petik, tetap cantumkan sumber.",
M("Daftar Pustaka")+": Nama Penulis. (Tahun). Judul. Kota: Penerbit. Urut abjad. Contoh: Keraf, G. (2010). Argumentasi dan Narasi. Jakarta: Gramedia.",
M("Plagiarisme")+": Menyontek tanpa cantumkan sumber. Dilarang! Harus parafrase + cantumkan sumber.",
H("Trik")+": 'Kutipan langsung?' cari yang ada petik dan persis. 'Tidak langsung?' cari parafrase, ga ada petik."
])},
english:{t:"🇬🇧 BUPENA English",
c:"5 Unit • Komplit",w:"#e91e63",isi:
B("Unit 1: Opinion & Suggestion — Komplit",[
M("Opinion")+": I think..., In my opinion..., I believe..., In my view..., As far as I'm concerned... Contoh: I think learning English is fun.",
M("Asking Opinion")+": What do you think about...? What is your opinion on...? How do you feel about...?",
M("Agreement")+": I agree. I totally agree. You're right. That's true. I couldn't agree more.",
M("Disagreement")+": I disagree. I don't think so. I'm afraid I disagree.",
M("Suggestion")+": You should..., You had better..., Why don't you...?, How about...?, I suggest you... Contoh: You should study harder.",
M("Offer")+": Can I help you? Shall I...? Would you like me to...?",
M("Structure")+": Opinion + Reason + Example. Contoh: I think online learning is good (opinion) because it's flexible (reason).",
H("Trik")+": 'Should' untuk saran. 'Must' untuk kewajiban kuat. 'Could' untuk kemungkinan / sopan."
])
+B("Unit 2: Narrative — Komplit",[
M("Pengertian")+": Teks yang menceritakan kisah (dongeng, legenda, fabel) untuk menghibur & memberi pesan moral. Pakai Past Tense.",
M("Struktur")+": 1) Orientation: siapa, kapan, dimana (Once upon a time...). 2) Complication: muncul masalah (One day, suddenly...). 3) Resolution: masalah selesai (Finally...). 4) Reorientation: pesan moral.",
M("Ciri")+": Past Tense (Verb 2), kata waktu lampau (once, one day, long ago), kata urutan (first, then, after that, finally), dialog langsung.",
M("Jenis")+": Fable (hewan bisa bicara, Kancil), Legend (Malin Kundang, Sangkuriang), Fairy Tale (Cinderella), Myth (dewa), Folktale (cerita rakyat).",
M("Past Tense")+": Regular: verb+ed (walked). Irregular: berubah (go→went, see→saw, buy→bought). Harus dihafal yang irregular!",
M("Past Continuous")+": was/were + verb-ing. While I was sleeping, someone knocked.",
H("Trik")+": Ada 'Once upon a time' + 'One day' + 'Finally' → pasti Narrative."
])
+B("Unit 3: Analytical — Komplit",[
M("Pengertian")+": Teks yang menyampaikan pendapat + argumen untuk meyakinkan pembaca bahwa pendapatnya benar. Fokus: meyakinkan, bukan menyuruh.",
M("Struktur")+": 1) Thesis: pendapat/isu. 2) Arguments: argumen + bukti (First, Second, Furthermore...). 3) Reiteration: pengulangan pendapat/simpulan.",
M("Ciri")+": Simple Present, kata argumentatif (first, second, furthermore, moreover, in conclusion), ada data/fakta, bahasa formal.",
M("Contoh Topik")+": Smoking should be banned, Online learning is effective, Social media is dangerous.",
M("Beda dengan Hortatory")+": Analytical: hanya meyakinkan, simpulan=Reiteration (mengulang). Hortatory: meyakinkan + menyuruh, simpulan=Recommendation (saran).",
H("Kata Penghubung")+": First, Secondly, Furthermore, Moreover, In addition, In conclusion, Therefore."
])
+B("Unit 4: Hortatory — Komplit",[
M("Pengertian")+": Teks yang menyampaikan pendapat + memberi saran agar pembaca MELAKUKAN sesuatu. Lebih kuat dari Analytical.",
M("Struktur")+": 1) Thesis. 2) Arguments. 3) Recommendation: saran (should, ought to, must, let's).",
M("Ciri")+": Simple Present, modal: should, ought to, must, had better. Kata: In conclusion, I recommend, We should...",
M("Contoh")+": We should recycle waste, Students should read more books, We must protect the environment.",
H("Trik")+": Ada 'should / must / recommendation / I suggest' di akhir → Hortatory. Tidak ada saran, hanya mengulang → Analytical."
])
+B("Unit 5: Song & Figurative — Komplit",[
M("Metaphor")+": Perumpamaan LANGSUNG, tanpa like/as. Contoh: You are my sunshine. Life is a journey.",
M("Simile")+": Pakai like/as. Contoh: As brave as a lion. White as snow. As busy as a bee.",
M("Personification")+": Benda mati seolah hidup. Contoh: The wind whispered. The sun smiled.",
M("Hyperbole")+": Berlebihan. Contoh: I'm so hungry I could eat a horse.",
M("Irony")+": Kebalikan dari yang dimaksud. Contoh: Hujan deras, bilang 'What a beautiful day!'",
M("Symbol")+": Lambang. White=purity, Red=love/danger, Dove=peace.",
M("Message")+": Cari tema, perasaan penyanyi, pesan moral. Jangan terjemahkan kata per kata.",
H("Trik")+": Ada 'like/as' → Simile. Tidak ada → Metaphor. Benda mati beraksi kayak manusia → Personification."
])},
biologi:{t:"🧬 BUPENA Biologi",
c:"6 Bab • Komplit",w:"#4caf50",isi:
B("Bab 1: Sel — Komplit",[
M("Teori Sel")+": 1) Semua makhluk hidup tersusun dari sel. 2) Sel adalah unit terkecil kehidupan. 3) Semua sel berasal dari sel sebelumnya (Omnis cellula e cellula).",
M("Prokariotik")+": Tidak punya inti sejati, tidak punya organel bermembran. Contoh: Bakteri. Ukuran kecil (1-10 mikrometer). Punya: dinding sel, membran, ribosom, plasmid, flagel.",
M("Eukariotik")+": Punya inti sejati. Contoh: Hewan, tumbuhan, jamur. Ukuran lebih besar (10-100 mikrometer). Punya organel lengkap.",
M("Nukleus")+": Pusat kontrol, berisi DNA. Atur pembelahan, pewarisan sifat, sintesis protein.",
M("Mitokondria")+": Pusat energi, hasilkan ATP lewat respirasi. Punya DNA sendiri. Disebut 'pabrik energi'.",
M("Ribosom")+": Tempat sintesis protein.",
M("RE")+": Kasar: ada ribosom, buat protein. Halus: ga ada ribosom, buat lipid, detoks.",
M("Golgi")+": Modifikasi, sortir, kemas protein & lipid untuk dikirim.",
M("Lisosom")+": Pencernaan intrasel, berisi enzim. Hanya di hewan.",
M("Vakuola")+": Hewan: kecil, banyak. Tumbuhan: besar, 1, jaga tekanan turgor.",
M("Kloroplas")+": Hanya tumbuhan & alga. Tempat fotosintesis. Berisi klorofil.",
M("Dinding Sel")+": Tumbuhan: selulosa. Jamur: kitin. Bakteri: peptidoglikan. Hewan: TIDAK punya.",
M("Membran")+": Fosfolipid bilayer, selektif permeabel.",
M("Transport")+": Difusi (pekat ke encer), Osmosis (air encer ke pekat), Transport Aktif (butuh ATP, melawan gradien), Endositosis (masuk), Eksositosis (keluar).",
H("Trik")+": Mitokondria=Energi. Ribosom=Protein. Nukleus=DNA. Kloroplas=Fotosintesis. Lisosom=Pencernaan."
])
+B("Bab 2: Jaringan — Komplit",[
M("Meristem")+": Jaringan muda, aktif membelah. Apikal (ujung akar & batang → tinggi), Lateral (kambium → diameter), Interkalar (ruas rumput).",
M("Epidermis")+": Lapisan terluar, pelindung. Di daun ada stomata + kutikula. Di akar ada rambut akar.",
M("Parenkim")+": Jaringan dasar, dinding tipis. Fungsi: fotosintesis, penyimpanan (umbi).",
M("Kolenkim")+": Penyangga tumbuhan muda, dinding menebal tidak merata, masih hidup. Contoh: batang seledri.",
M("Sklerenkim")+": Penyangga tumbuhan tua, dinding tebal, sel mati. Serat & sklereid (kulit kacang).",
M("Xilem")+": Pembuluh kayu. Angkut AIR + mineral dari akar ke daun. Sel mati. SATU ARAH ke atas.",
M("Floem")+": Pembuluh tapis. Angkut HASIL FOTOSINTESIS (gula) dari daun ke seluruh tubuh. Sel hidup. DUA ARAH.",
M("Epitel (Hewan)"+": Pelapis permukaan (kulit, usus). Bentuk: pipih, kubus, silindris.",
M("Ikat (Hewan)"+": Pengikat & penyokong. Tulang, tulang rawan, darah, lemak, tendon (otot ke tulang), ligamen (tulang ke tulang).",
M("Otot (Hewan)"+": Polos (tidak sadar, organ dalam, 1 inti), Lurik (sadar, menempel tulang, banyak inti), Jantung (di jantung, bercabang, tidak sadar).",
M("Saraf")+": Neuron + neuroglia. Hantar impuls. Neuron: dendrit (terima), badan sel, akson (kirim).",
H("Trik")+": Xilem=Air naik (X ke atas). Floem=Food ke mana-mana."
])
+B("Bab 3: Gerak & Otot — Komplit",[
M("Rangka")+": Penyangga, pelindung organ (tengkorak lindungi otak, rusuk lindungi jantung/paru), tempat melekat otot, tempat buat sel darah (sumsum), simpan kalsium.",
M("Tulang Rawan")+": Lentur, tidak ada pembuluh darah. Contoh: telinga, hidung. Pada bayi banyak, makin tua jadi keras.",
M("Tulang Keras")+": Keras, ada osteosit, kalsium. Contoh: paha (femur, terpanjang & terkuat).",
M("Engsel")+": Gerak 1 arah (buka-tutup) seperti pintu. Contoh: lutut, siku.",
M("Peluru")+": Gerak segala arah (360°). Contoh: bahu, panggul.",
M("Putar")+": Gerak memutar. Contoh: leher.",
M("Pelana")+": Gerak 2 arah. Contoh: ibu jari.",
M("Otot & Kontraksi")+": Fleksor (tekuk, bisep) & Ekstensor (lurus, trisep) bekerja berpasangan. Butuh ATP + Ca2+. Teori sliding filament: aktin & miosin saling tarik.",
M("Gangguan")+": Osteoporosis (keropos, kurang kalsium), Artritis (radang sendi), Kram, Tetanus, Kifosis (bungkuk ke belakang), Lordosis (ke depan), Skoliosis (bengkok samping), Patah tulang, Dislokasi.",
H("Trik")+": Engsel=Pintu. Peluru=Bola. Putar=Leher."
])
+B("Bab 4: Darah — Komplit",[
M("Jantung")+": 4 ruang: Atrium kanan, Ventrikel kanan, Atrium kiri, Ventrikel kiri. Kanan: darah kotor (CO2). Kiri: darah bersih (O2).",
M("Peredaran Kecil")+": Ventrikel kanan → Arteri Pulmonalis → Paru-paru (tukar CO2 jadi O2) → Vena Pulmonalis → Atrium kiri. Tujuan: ambil O2 di paru.",
M("Peredaran Besar")+": Ventrikel kiri → Aorta → Seluruh tubuh → Vena Cava → Atrium kanan. Tujuan: kirim O2 + nutrisi, ambil CO2 + sampah.",
M("Arteri")+": Dinding tebal, elastis, tekanan tinggi, bawa darah dari jantung. Kecuali arteri pulmonalis (bawa darah kotor).",
M("Vena")+": Dinding tipis, ada katup, tekanan rendah, bawa darah ke jantung. Kecuali vena pulmonalis (bawa darah bersih).",
M("Kapiler")+": Paling kecil, dinding 1 lapis, tempat pertukaran O2, CO2, nutrisi.",
M("Eritrosit")+": Bikonkaf, tidak punya inti, berisi hemoglobin, umur 120 hari, dibuat di sumsum, dihancurkan di limpa/hati. Bawa O2 & CO2.",
M("Leukosit")+": Punya inti, tidak berwarna, bisa fagositosis. Lawan penyakit. Jenis: Neutrofil, Limfosit (buat antibodi), Monosit, Eosinofil, Basofil. Normal: 5.000-10.000/mm³. Naik → infeksi.",
M("Trombosit")+": Pecahan megakariosit, tidak punya inti. Pembekuan darah. Luka: trombosit pecah → trombin → fibrinogen jadi fibrin (benang) → sumbat luka.",
M("Plasma")+": 55% darah, cairan kuning: air 90%, protein (albumin, globulin, fibrinogen), garam, hormon.",
M("Golongan Darah")+": A (antigen A), B (antigen B), AB (A+B, penerima universal), O (tanpa antigen, pendonor universal). Rhesus: Rh+ (punya D), Rh- (tidak punya).",
M("Tekanan")+": Sistol (kontraksi, normal 120) / Diastol (relaksasi, normal 80). Hipertensi: >140/90. Hipotensi: <90/60.",
M("Penyakit")+": Anemia (Hb kurang), Leukemia (kanker darah putih), Hemofilia (susah beku), Jantung koroner, Stroke, Hipertensi, Varises.",
H("Trik")+": Arteri=dari jantung (Away). Vena=ke jantung. AB penerima universal, O pendonor universal."
])
+B("Bab 5: Pencernaan & Pernapasan — Komplit",[
M("Mulut")+": Mekanik (gigi) + kimiawi (amilase). Gigi: seri (potong), taring (sobek), geraham (giling). Saliva: amilase ubah amilum → maltosa.",
M("Kerongkongan")+": Saluran mulut ke lambung. Gerak peristaltik dorong makanan. Ada katup biar ga balik.",
M("Lambung")+": pH asam (1,5-2) karena HCl. Enzim: Pepsin (protein → pepton), Renin (susu → kasein), Lipase. HCl: bunuh kuman + aktifkan pepsin. Hasil: kim.",
M("Usus Halus")+": Tempat pencernaan & penyerapan utama. Duodenum: terima getah pankreas + empedu. Jejunum & Ileum: penyerapan + vili. Pankreas: Amilase, Tripsin (protein → asam amino), Lipase (lemak → asam lemak + gliserol). Empedu: emulsikan lemak.",
M("Usus Besar")+": Serap air + vitamin K. Sisa jadi feses. Ada apendiks.",
M("Gangguan Pencernaan")+": Maag, Diare, Sembelit, Sariawan, Usus buntu, Hepatitis, Batu empedu.",
M("Pernapasan")+": Hidung (filter, hangatkan, lembabkan), Faring, Laring (pita suara), Trakea, Bronkus, Bronkiolus, Alveolus (kantong kecil, tempat pertukaran O2 & CO2).",
M("Mekanisme Napas")+": Inspirasi (hirup): diafragma turun, rongga dada besar, udara masuk. Ekspirasi: diafragma naik, udara keluar. Normal: 12-20x/menit.",
M("Volume Paru")+": Tidal 500 mL, Cadangan inspirasi 3000 mL, Cadangan ekspirasi 1100 mL, Residu 1200 mL, Vital 4800 mL, Total 6000 mL.",
M("Transport")+": O2 diikat Hb jadi HbO2 di paru, dilepas di jaringan. CO2: bikarbonat 60%, karbamino 30%, larut 10%.",
M("Gangguan Napas")+": Asma, Bronkitis, Pneumonia, TBC, Emfisema, Kanker paru, Influenza.",
H("Enzim Wajib")+": Amilase=Amilum→Gula. Pepsin=Protein→Pepton. Tripsin=Protein→Asam amino. Lipase=Lemak→Asam lemak."
])
+B("Bab 6: Ekskresi — Komplit",[
M("Ekskresi")+": Pengeluaran zat sisa metabolisme yang beracun. Beda dengan defekasi (feses) & sekresi (zat berguna, hormon/enzim).",
M("Ginjal")+": 2 buah, bentuk kacang, di pinggang. Saring darah, buat urine, atur air, garam, pH, tekanan darah, buat eritropoetin & vitamin D aktif.",
M("Nefron")+": Unit terkecil ginjal, ~1 juta per ginjal. Glomerulus, Kapsul Bowman, Tubulus proksimal, Lengkung Henle, Tubulus distal, Kolektivus.",
M("Proses Urine")+": 1) Filtrasi (saring di glomerulus → urine primer). 2) Reabsorpsi (serap kembali di proksimal + Henle → urine sekunder). 3) Augmentasi (tambah di distal → urine sesungguhnya).",
M("Urine Normal")+": Kuning jernih, pH 4,5-8, berisi air, urea, garam. Tidak ada glukosa & protein. Ada glukosa → diabetes. Ada protein → ginjal bocor.",
M("Kulit")+": Ekskresi keringat (air + garam + urea). Fungsi lain: pelindung, atur suhu, indra peraba, buat vitamin D.",
M("Hati")+": Ekskresi bilirubin (dari Hb rusak → empedu → feses kuning), urea, detoks racun/obat/alkohol.",
M("Paru-paru")+": Ekskresi CO2 + uap air saat bernapas.",
M("Gangguan")+": Gagal ginjal (harus cuci darah/dialisis/transplantasi), Batu ginjal, Diabetes melitus (glukosa di urine), Diabetes insipidus (urine banyak encer, ADH kurang), Albuminuria (protein di urine), Nefritis, Hepatitis, Sirosis.",
H("Trik")+": Filtrasi=Saring. Reabsorpsi=Serap kembali. Augmentasi=Tambah. Urutan: F-R-A."
])},
pancasila:{t:"🇮🇩 BUPENA Pancasila",
c:"6 Bab • Komplit",w:"#e53935",isi:
B("Bab 1: Pancasila — Komplit",[
M("Pengertian")+": Dasar negara & ideologi Indonesia. Panca=lima, Sila=dasar. Digali dari nilai bangsa sendiri.",
M("Sejarah")+": 1 Juni 1945: Soekarno pidato Pancasila. 22 Juni 1945: Piagam Jakarta (ada 7 kata syariat). 18 Agustus 1945: PPKI hapus 7 kata itu, jadi Pancasila final, agar semua agama adil & bersatu.",
M("Sila 1")+": Ketuhanan YME. Percaya Tuhan, toleransi, tidak memaksakan agama. Lambang: Bintang.",
M("Sila 2")+": Kemanusiaan yang Adil & Beradab. Sama derajat, saling hormati, junjung HAM, tidak bully, tidak rasis. Lambang: Rantai.",
M("Sila 3")+": Persatuan Indonesia. Cinta tanah air, jaga persatuan, rela berkorban, tidak tawuran. Lambang: Pohon Beringin.",
M("Sila 4")+": Kerakyatan yang Dipimpin Hikmat dalam Permusyawaratan/Perwakilan. Demokrasi, musyawarah mufakat, hargai pendapat. Lambang: Kepala Banteng.",
M("Sila 5")+": Keadilan Sosial bagi Seluruh Rakyat Indonesia. Adil, pemerataan, sejahtera untuk semua, tidak korupsi. Lambang: Padi & Kapas.",
M("Fungsi")+": Dasar negara, Ideologi, Pandangan hidup, Kepribadian bangsa, Pemersatu, Filter budaya asing.",
H("Trik")+": 1=Bintang, 2=Rantai, 3=Beringin, 4=Banteng, 5=Padi Kapas. Toleransi→1, Tidak bully/HAM→2, Cinta tanah air→3, Musyawarah→4, Bantuan/adil→5."
])
+B("Bab 2: UUD 1945 — Komplit",[
M("Pengertian")+": Konstitusi / hukum dasar tertulis tertinggi. Semua peraturan di bawahnya harus sesuai UUD. Disahkan 18 Agustus 1945.",
M("Kedudukan")+": Tertinggi: 1) UUD, 2) Tap MPR, 3) UU/Perppu, 4) PP, 5) Perpres, 6) Perda. UU yang bertentangan dengan UUD bisa dibatalkan MK.",
M("Pembukaan")+": 4 alinea. 1: Kemerdekaan hak segala bangsa. 2: Cita-cita merdeka, bersatu, berdaulat, adil, makmur. 3: Pernyataan kemerdekaan (atas berkat rahmat Allah). 4: Tujuan negara + Pancasila. Pembukaan TIDAK boleh diubah.",
M("Pasal Penting")+": Pasal 1 Ayat 1: Negara kesatuan berbentuk republik. Ayat 2: Kedaulatan di tangan rakyat. Ayat 3: Negara hukum. Pasal 27: Sama di depan hukum, wajib bela negara. Pasal 28: Berserikat, berkumpul, berpendapat. Pasal 29: Berdasar Ketuhanan, jamin kemerdekaan beragama. Pasal 31: Berhak pendidikan. Pasal 33: Perekonomian usaha bersama, bumi & air dikuasai negara. Pasal 34: Fakir miskin dipelihara negara.",
M("Amandemen")+": 4x (1999, 2000, 2001, 2002). Batasi presiden maks 2 periode, HAM lebih lengkap, DPD, MK, KY, pemilu langsung.",
M("Lembaga")+": MPR (ubah UUD, lantik presiden), DPR (buat UU, anggaran, awasi), DPD (wakil daerah), Presiden (eksekutif), MA (peradilan tertinggi), MK (uji UU, sengketa pemilu), KY (jaga hakim), BPK (periksa keuangan).",
H("Trik")+": Kedaulatan di tangan rakyat → Pasal 1 Ayat 2. Negara hukum → Pasal 1 Ayat 3."
])
+B("Bab 3: HAM — Komplit",[
M("Pengertian")+": Hak yang melekat sejak lahir, anugerah Tuhan, tidak bisa dicabut. Berlaku untuk semua orang, tanpa beda suku, agama, gender.",
M("Ciri")+": Hakiki (dari lahir), Universal (semua orang), Tidak bisa dicabut, Tidak bisa dibagi.",
M("Jenis")+": Sipil (hidup, bebas dari penyiksaan, berpendapat, beragama), Politik (pilih & dipilih), Ekonomi (bekerja, upah layak), Sosial-Budaya (pendidikan, kesehatan), Hukum (sama di depan hukum, praduga tak bersalah).",
M("HAM di UUD")+": Pasal 28A-28J. 28A: Hidup. 28B: Berkeluarga. 28C: Pendidikan. 28D: Pekerjaan layak. 28E: Beragama & berpendapat. 28F: Komunikasi & info. 28G: Perlindungan diri. 28H: Sejahtera. 28I: Tidak disiksa. 28J: Wajib hormati HAM orang lain.",
M("Kewajiban Asasi")+": Wajib hormati HAM orang lain. Hakmu berakhir saat hak orang lain mulai. Bebas berpendapat, tapi tidak boleh fitnah / ujaran kebencian.",
M("Pelanggaran")+": Ringan: bully, diskriminasi, tidak kasih upah layak. Berat: genosida, kejahatan kemanusiaan, penyiksaan sistematis. Contoh: Holocaust, Apartheid.",
M("Penegakan")+": Komnas HAM, Pengadilan HAM, UU 39/1999 tentang HAM, UU 26/2000 tentang Pengadilan HAM.",
H("Trik")+": Hak hidup → 28A. Pendidikan → 28C. Beragama → 28E."
])
+B("Bab 4: Bhinneka — Komplit",[
M("Arti")+": Bhinneka=berbeda-beda, Tunggal=satu, Ika=itu. Berbeda-beda tetapi tetap satu jua. Semboyan di Garuda, dari kitab Sutasoma karya Mpu Tantular (Majapahit).",
M("Keberagaman")+": Suku: 1.300+ (Jawa, Sunda, Batak, Minang, Bugis, Dayak, Papua). Bahasa: 700+. Agama: Islam, Kristen, Katolik, Hindu, Buddha, Konghucu + kepercayaan lokal. Pulau: 17.000+.",
M("Faktor")+": Letak geografis (kepulauan), Sejarah (perdagangan, migrasi), Kondisi alam, Agama.",
M("Manfaat")+": Kaya budaya, pariwisata menarik, saling belajar, ekonomi kreatif.",
M("Ancaman")+": Etnosentrisme (merasa suku sendiri paling hebat), Stereotip, Diskriminasi & rasisme, Konflik SARA, Fanatisme berlebihan.",
M("Cara Jaga")+": Toleransi, Gotong royong, Pendidikan multikultural, Tidak sebar hoaks SARA, Bangga jadi Indonesia.",
M("Integrasi")+": Penyatuan berbagai kelompok jadi satu Indonesia. Pendorong: Pancasila, UUD, bahasa Indonesia, bendera, lagu kebangsaan, sejarah perjuangan bersama. Penghambat: ketidakadilan, kemiskinan, korupsi, hoaks.",
M("Contoh")+": Sumpah Pemuda 1928: beda suku, bahasa, tapi sepakat 1 tanah air, 1 bangsa, 1 bahasa: Indonesia.",
H("Trik")+": Semboyan → Bhinneka Tunggal Ika. Kitab → Sutasoma, Mpu Tantular."
])
+B("Bab 5: Demokrasi — Komplit",[
M("Pengertian")+": Dari Yunani: Demos=rakyat, Kratos=kekuasaan. Pemerintahan dari rakyat, oleh rakyat, untuk rakyat (Lincoln).",
M("Prinsip")+": Kedaulatan rakyat, Persamaan di depan hukum, Kebebasan berpendapat yang bertanggung jawab, Pemilu bebas & jujur, Mayoritas + hargai minoritas, Pers bebas, Pembatasan kekuasaan.",
M("Langsung vs Tidak Langsung")+": Langsung: rakyat langsung voting (Yunani kuno, referendum). Tidak langsung: rakyat pilih wakil (DPR, Presiden) yang memutuskan. Indonesia pakai tidak langsung.",
M("Demokrasi Pancasila")+": Khas Indonesia, berdasar Pancasila, mengutamakan musyawarah mufakat, menghargai HAM, berketuhanan, berkeadilan. Beda dengan liberal (bebas banget) & komunis (semua diatur negara).",
M("Pemilu")+": Sarana pilih pemimpin. Asas: Luber Jurdil (Langsung, Umum, Bebas, Rahasia, Jujur, Adil). 5 tahun sekali. Syarat: WNI 17+ atau sudah menikah.",
M("Partisipasi")+": Voting, ikut organisasi, demo damai yang tertib, kritik lewat media, musyawarah, gotong royong.",
M("Tantangan")+": Politik uang, hoaks, golput, apatis, korupsi, intoleransi.",
M("Di Sekolah")+": Musyawarah kelas, voting ketua OSIS, hargai pendapat yang beda, tidak memaksakan kehendak.",
H("Trik")+": Demokrasi=Rakyat berkuasa. Luber Jurdil=asas pemilu. Musyawarah mufakat=ciri Demokrasi Pancasila."
])
+B("Bab 6: Hak & Kewajiban — Komplit",[
M("Warga Negara")+": Orang yang secara hukum jadi anggota suatu negara. WNI diatur UU 12/2006. Bisa karena: kelahiran, perkawinan, naturalisasi.",
M("Hak")+": Hidup, Pendidikan (Pasal 31), Pekerjaan & penghidupan layak (Pasal 27 Ayat 2), Beragama (Pasal 29), Berserikat & berpendapat (Pasal 28), Perlindungan hukum, Pilih & dipilih, Kesehatan, Punya properti.",
M("Kewajiban")+": Taat hukum & UUD (Pasal 27 Ayat 1), Bela negara (Pasal 27 Ayat 3, Pasal 30), Bayar pajak (Pasal 23A), Ikut pendidikan dasar, Hormati HAM orang lain, Jaga lingkungan, Hormati lambang negara.",
M("Hak vs Kewajiban")+": Hak=apa yang kita TERIMA. Kewajiban=apa yang harus kita LAKUKAN. Keduanya seimbang, tidak boleh hanya menuntut hak tapi lupa kewajiban.",
M("Bela Negara")+": Bukan hanya perang! Belajar sungguh-sungguh, taat hukum, jaga lingkungan, tidak sebar hoaks, cinta produk Indonesia, ikut upacara, jadi relawan. Fisik: TNI, Polri. Non-fisik: semua warga.",
M("Pajak")+": Iuran wajib untuk negara, dipakai untuk pembangunan: jalan, sekolah, rumah sakit, gaji guru, bansos. Jenis: PPh, PPN, PBB, Bea Cukai.",
H("Trik")+": Hak=Dapat. Kewajiban=Lakukan. Bela negara=Pasal 27 Ayat 3 + Pasal 30. Pajak=Pasal 23A."
])},
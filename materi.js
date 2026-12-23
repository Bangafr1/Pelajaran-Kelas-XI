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
arab:{t:"🕌 BUPENA Arab",
c:"5 Bab • Komplit",w:"#009688",isi:
B("Bab 1: Isim, Fiil, Harf — Komplit",[
M("Isim")+": Kata benda / nama. Contoh: كتاب (buku), مدرسة (sekolah), محمد. Ciri: bisa pakai ال, bisa tanwin, bisa didahului huruf jar.",
M("Fiil")+": Kata kerja. Contoh: كتب (telah menulis), يقرأ (sedang membaca), ادرس (belajarlah!). Berubah sesuai waktu & pelaku.",
M("Harf")+": Kata sambung, tidak punya arti sendiri. Contoh: في (di), إلى (ke), من (dari), على (di atas).",
M("Isim")+": Mudzakkar (laki-laki, ولد) & Muannats (perempuan, بنت, biasanya akhiran ة). Mufrad (1), Mutsanna (2, akhiran ان), Jama' (banyak).",
M("Fiil")+": Madhi (lampau), Mudhori (sekarang/akan), Amr (perintah).",
H("Trik")+": Bisa dikasih ال → Isim. Bisa dikasih 'sudah/sedang/akan' → Fiil. Ga bisa sendiri → Harf."
])
+B("Bab 2: Mubtada & Khobar — Komplit",[
M("Jumlah Ismiyyah")+": Kalimat yang dimulai Isim. Terdiri dari Mubtada + Khobar. Contoh: محمد طالب (Muhammad adalah pelajar).",
M("Mubtada")+": Subjek. Selalu marfu' (dhommah). Contoh: الكتاب جديد → الكتاب = mubtada.",
M("Khobar")+": Predikat. Juga marfu'. Contoh: الكتاب جديد → جديد = khobar (baru).",
M("Syarat")+": Mubtada biasanya ma'rifat (pakai ال / nama), Khobar biasanya nakirah. Contoh: هذا كتاب → هذا mubtada, كتاب khobar.",
M("Khobar Mufrad")+": 1 kata. Contoh: الله أكبر.",
M("Khobar Jumlah")+": Berupa kalimat. Contoh: محمد أبوه عالم.",
M("Khobar Syibhu Jumlah")+": Berupa jar + majrur / zharf. Contoh: الكتاب على الطاولة.",
H("Trik")+": Cari dulu mubtada (siapa/apanya), baru khobar (bagaimana/di mana/apa). Kalau dimulai Isim, pasti Jumlah Ismiyyah."
])
+B("Bab 3: Dhomir — Komplit",[
M("Dhomir")+": Kata ganti. Menggantikan Isim biar ga diulang-ulang.",
M("Munfashil")+": Berdiri sendiri: أنا=saya, نحن=kami, أنتَ=kamu (lk), أنتِ=kamu (pr), أنتما=kalian berdua, أنتم=kalian (lk), أنتن=kalian (pr), هو=dia (lk), هي=dia (pr), هما=mereka berdua, هم=mereka (lk), هن=mereka (pr).",
M("Muttashil")+": Nempel di akhir. Contoh: كتابي (bukuku), كتابك (bukumu), كتابه (bukunya).",
M("Mustatir")+": Tersembunyi. Contoh: أقرأ (saya membaca) — أنا tersembunyi di dalam fiil.",
M("Contoh")+": أنا طالب (Saya pelajar). هو معلم (Dia guru lk). هي معلمة (Dia guru pr). نحن مسلمون (Kami muslim).",
H("Hafalan")+": Ana-Anta-Anti-Huwa-Hiya-Nahnu = Saya-Kamu lk-Kamu pr-Dia lk-Dia pr-Kami. 6 yang paling sering keluar."
])
+B("Bab 4: Madhi & Mudhori — Komplit",[
M("Madhi")+": Lampau, sudah terjadi. Pola: فَعَلَ. Contoh: كَتَبَ (telah menulis), قَرَأَ, ذَهَبَ. Ciri: harakat akhir fathah untuk huwa.",
M("Tashrif Madhi")+": هو كتب, هي كتبت, أنت كتبت, أنا كتبت, نحن كتبنا, هم كتبوا, هن كتبن.",
M("Mudhori")+": Sekarang/akan. Ciri: ada huruf mudhoro'ah di depan: أ / ن / ي / ت (anaitu). Contoh: يَكْتُبُ.",
M("Tashrif Mudhori")+": هو يكتب, هي تكتب, أنت تكتب, أنا أكتب, نحن نكتب, هم يكتبون, هن يكتبن.",
M("Amr")+": Perintah. Contoh: اكتب (tulislah!), اقرأ (bacalah!), اذهب (pergilah!).",
M("Nahyi")+": Larangan, pakai لا + Mudhori. Contoh: لا تكتب (jangan menulis!).",
H("Trik")+": Madhi=sudah. Mudhori=ada أ ن ي ت di depan. Amr=perintah. Nahyi=لا + Mudhori."
])
+B("Bab 5: Angka & Waktu — Komplit",[
M("Angka 1-10")+": ١ واحد, ٢ اثنان, ٣ ثلاثة, ٤ أربعة, ٥ خمسة, ٦ ستة, ٧ سبعة, ٨ ثمانية, ٩ تسعة, ١٠ عشرة.",
M("Angka 11-20")+": ١١ أحد عشر, ١٢ اثنا عشر, ١٣ ثلاثة عشر, ١٤ أربعة عشر, ١٥ خمسة عشر, ٢٠ عشرون.",
M("Puluhan")+": ٢٠ عشرون, ٣٠ ثلاثون, ٤٠ أربعون, ٥٠ خمسون, ٦٠ ستون, ٧٠ سبعون, ٨٠ ثمانون, ٩٠ تسعون, ١٠٠ مائة.",
M("Hari")+": الأحد (Ahad), الاثنين (Senin), الثلاثاء (Selasa), الأربعاء (Rabu), الخميس (Kamis), الجمعة (Jumat), السبت (Sabtu).",
M("Waktu")+": صباحا (pagi), نهارا (siang), ليلا (malam), اليوم (hari ini), غدا (besok), أمس (kemarin).",
M("Kata Tanya")+": من (siapa), ماذا (apa), أين (di mana), متى (kapan), لماذا (mengapa), كيف (bagaimana), كم (berapa).",
H("Trik")+": Angka 1-2 mengikuti mudzakkar/muannats. Angka 3-10 kebalikannya: bendanya mudzakkar, angkanya muannats (pakai ة)."
])},
pai:{t:"☪️ BUPENA PAI",
c:"6 Bab • Komplit",w:"#2e7d32",isi:
B("Bab 1: Iman — Komplit",[
M("Rukun Iman")+": 6: 1) Allah, 2) Malaikat, 3) Kitab, 4) Rasul, 5) Hari Akhir, 6) Qadha & Qadar. Iman = percaya di hati, diucapkan lisan, diamalkan perbuatan.",
M("Iman kepada Allah")+": Percaya Allah ada, Esa, tidak ada sekutu, Maha Sempurna, punya Asmaul Husna. Bukti: alam teratur, Al-Qur'an.",
M("Iman kepada Malaikat")+": Dicipta dari cahaya, taat, tidak makan/minum, tidak berjenis kelamin. 10 wajib: Jibril (wahyu), Mikail (rezeki/hujan), Israfil (sangkakala), Izrail (cabut nyawa), Munkar-Nakir (tanya kubur), Raqib-Atid (catat amal), Malik (neraka), Ridwan (surga).",
M("Qadha & Qadar")+": Qadha=ketetapan Allah. Qadar=perwujudan ketetapan. Ada yang tidak bisa diubah (jenis kelamin, ajal) dan yang bisa diusahakan (rezeki, ilmu) lewat ikhtiar + doa + tawakal.",
H("Trik")+": Rukun Iman 6, Rukun Islam 5. Jangan ketuker."
])
+B("Bab 2: Kitab & Rasul — Komplit",[
M("Kitab")+": Taurat (Musa), Zabur (Daud), Injil (Isa), Al-Qur'an (Muhammad). Al-Qur'an penyempurna & penjaga kitab sebelumnya, dijamin keasliannya.",
M("Ulul Azmi")+": 5 yang ketabahan luar biasa: Nuh, Ibrahim, Musa, Isa, Muhammad SAW.",
M("Sifat Rasul")+": Shiddiq (jujur), Amanah (dapat dipercaya), Tabligh (menyampaikan), Fathanah (cerdas). Lawannya: Kadzib, Khianat, Kitman, Baladah.",
M("Nabi vs Rasul")+": Nabi terima wahyu untuk dirinya, Rasul terima wahyu untuk disampaikan ke umat. Semua Rasul pasti Nabi, tidak semua Nabi adalah Rasul. Nabi 124.000, Rasul 313, wajib diketahui 25."
])
+B("Bab 3: Hari Akhir — Komplit",[
M("Hari Akhir")+": Kiamat Sugra (kecil: kematian, bencana) & Kubra (besar: hancur semesta). Tanda: Dajjal, Ya'juj Ma'juj, turunnya Isa, terbit matahari dari barat.",
M("Barzakh")+": Alam kubur, antara dunia & akhirat. Ada nikmat/azab kubur, ditanya Munkar-Nakir.",
M("Hisab & Jaza")+": Yaumul Hisab: perhitungan amal, ditimbang di Mizan. Yaumul Jaza: pembalasan (surga/neraka). Syafaat: pertolongan Nabi Muhammad.",
M("Hikmah")+": Sadar hidup sementara, semangat beramal, takut dosa, sabar menghadapi musibah."
])
+B("Bab 4: Akhlak — Komplit",[
M("Terpuji")+": Jujur, amanah, sabar, syukur, tawadhu (rendah hati), pemaaf, tolong-menolong, hormat orang tua & guru, disiplin.",
M("Tercela")+": Bohong, sombong (takabur), riya (pamer), hasad (iri), ghibah (gosip), namimah (adu domba), kikir, boros, durhaka.",
M("Kepada Allah")+": Iman, ibadah, syukur, tawakal, ikhlas.",
M("Kepada Orang Tua")+": Birrul walidain (berbakti), tidak membentak, mendoakan, membantu. Ridha Allah tergantung ridha orang tua.",
M("Kepada Sesama")+": Jujur, tolong-menolong, tidak menyakiti, menghormati perbedaan."
])
+B("Bab 5: Shalat & Puasa — Komplit",[
M("Shalat")+": Subuh 2, Dzuhur 4, Ashar 4, Maghrib 3, Isya 4. Total 17 rakaat. Syarat: Islam, baligh, berakal, suci, tutup aurat, menghadap kiblat, masuk waktu, niat. Rukun: niat, takbiratul ihram, berdiri, baca Al-Fatihah, ruku, sujud, duduk, tahiyat, salam, tertib. Batal: hadas, najis, bicara sengaja, tertawa, makan/minum.",
M("Puasa")+": Wajib Ramadhan, sunnah Senin-Kamis, Ayyamul Bidh, Arafah, Syawal. Batal: makan/minum sengaja, muntah sengaja, haid/nifas, murtad, berhubungan siang hari. Hikmah: takwa, empati, sehat, disiplin.",
M("Zakat")+": Fitrah (akhir Ramadhan, 2,5 kg makanan pokok) & Mal (harta sudah nisab & haul 1 tahun, 2,5%). Penerima: 8 asnaf (fakir, miskin, amil, muallaf, riqab, gharimin, fisabilillah, ibnu sabil).",
M("Haji")+": Rukun Islam ke-5, wajib bagi yang mampu. Rukun: ihram, wukuf di Arafah, thawaf, sa'i, tahallul, tertib."
])
+B("Bab 6: Sejarah Islam — Komplit",[
M("Sejarah")+": Lahir Nabi 571 M (Tahun Gajah), Wahyu pertama 610 M di Gua Hira (Al-Alaq 1-5), Hijrah 622 M (awal Hijriah), Wafat 632 M.",
M("Khulafaur Rasyidin")+": Abu Bakar (632-634, perangi murtad, kumpulkan Al-Qur'an), Umar (634-644, perluasan besar, kalender Hijriah), Utsman (644-656, mushaf resmi), Ali (656-661).",
M("Peradaban")+": Umayyah (Damaskus), Abbasiyah (Baghdad, zaman keemasan ilmu), Ayyubiyah (Shalahuddin), Utsmaniyah (Turki). Ilmuwan: Al-Khawarizmi (aljabar), Ibnu Sina (kedokteran), Al-Ghazali.",
H("Trik")+": 571 lahir, 610 wahyu, 622 hijrah, 632 wafat."
])},
pjok:{t:"⚽ BUPENA PJOK",
c:"5 Bab • Komplit",w:"#1976d2",isi:
B("Bab 1: Bola Besar — Komplit",[
M("Sepak Bola")+": 11 pemain, 2x45 menit, istirahat 15 menit. Teknik: passing, dribbling, shooting, heading, controlling, tackling. Posisi: kiper, bek, gelandang, penyerang. Pelanggaran: handsball, offside, foul → kartu kuning & merah.",
M("Voli")+": 6 pemain, net putra 2,43 m, putri 2,24 m. Teknik: servis (bawah/atas/jump), passing bawah, passing atas (set up), smash, block, dig. Rally point: 25 poin, 3 set menang.",
M("Basket")+": 5 pemain, 4x10 menit (FIBA). Teknik: dribbling, passing (chest, bounce, overhead), shooting (lay up, jump shot, free throw), rebound, pivot, block. Nilai: free throw 1, dalam garis 2, luar garis 3. Pelanggaran: travelling, double dribble, 3 detik, 24 detik harus shooting."
])
+B("Bab 2: Bola Kecil — Komplit",[
M("Bulu Tangkis")+": Servis, lob (tinggi jauh), dropshot (jatuh dekat net), smash (keras menukik), drive (cepat datar), netting. Lapangan 13,4 x 6,1 m. Poin 21, rally point.",
M("Tenis Meja")+": Bet, bola kecil, meja 2,74 x 1,525 m. Teknik: forehand, backhand, push, drive, spin (topspin, backspin), smash, servis. Poin 11, deuce kalau 10-10.",
M("Kasti & Rounders")+": Kasti: memukul bola, lari ke pos. Rounders mirip, ada pemukul & pelambung. Melatih kerjasama & kecepatan."
])
+B("Bab 3: Atletik — Komplit",[
M("Lari")+": Sprint 100m (start jongkok), 200m, 400m, 800m (menengah), 1500m+, maraton 42,195 km (daya tahan). Start: jongkok, melayang, berdiri. Finish: dada condong ke depan.",
M("Lompat")+": Lompat jauh (awalan, tolakan 1 kaki, melayang, mendarat 2 kaki), Lompat tinggi (straddle, flop/Fosbury), Lompat galah.",
M("Lempar")+": Tolak peluru (tolak, bukan lempar, dari leher), Lempar lembing, Lempar cakram, Lontar martil. Sudut terbaik sekitar 45°.",
M("Jalan Cepat")+": Satu kaki selalu kontak tanah, lutut lurus saat menapak. Beda dengan lari (ada fase melayang)."
])
+B("Bab 4: Senam — Komplit",[
M("Senam Lantai")+": Tanpa alat. Roll depan, roll belakang, kayang, handstand, headstand, cartwheel (meroda), sikap lilin, salto. Prinsip: kelenturan, keseimbangan, kekuatan.",
M("Senam Irama")+": Dengan iringan musik/hitungan, mengutamakan keindahan & kelenturan. Alat: pita, bola, simpai, gada.",
M("Senam Ketangkasan")+": Pakai alat: palang, kuda-kuda, gelang-gelang. Melatih keberanian & kekuatan."
])
+B("Bab 5: Kebugaran — Komplit",[
M("Kebugaran")+": Kemampuan tubuh melakukan aktivitas tanpa lelah berlebihan. Komponen: 1) Kekuatan (push up), 2) Daya tahan (lari 12 menit), 3) Kecepatan (sprint 50m), 4) Kelenturan (sit & reach), 5) Kelincahan (shuttle run), 6) Keseimbangan (stork stand), 7) Koordinasi, 8) Power (vertical jump).",
M("Latihan")+": Prinsip: overload (bertahap naik), spesifitas (sesuai tujuan), reversibilitas (kalau berhenti, turun lagi), individual. Pemanasan → inti → pendinginan.",
M("Gizi & Istirahat")+": Karbohidrat (energi), Protein (otot), Lemak (cadangan), Vitamin & Mineral, Air. Tidur 7-9 jam untuk remaja. Hindari rokok, alkohol, narkoba.",
M("Penyakit")+": Obesitas (kurangi gula, olahraga), Anemia (makan zat besi), Dehidrasi (minum cukup)."
])},
bk:{t:"💬 BUPENA BK",
c:"5 Bab • Komplit",w:"#7b1fa2",isi:
B("Bab 1: Konsep Diri — Komplit",[
M("Konsep Diri")+": Cara kita memandang diri sendiri: siapa aku, apa kelebihan/kekurangan. Terdiri: gambaran diri (fisik), harga diri (apakah aku berharga), ideal diri (ingin jadi apa).",
M("Harga Diri")+": Tinggi = percaya diri, berani coba, tidak mudah down. Rendah = minder, takut salah, mudah ikut-ikutan. Cara naikkan: kenali kelebihan, fokus proses, bergaul positif, catat prestasi kecil.",
M("Identitas Remaja")+": Masa mencari jati diri (Erikson: identity vs role confusion). Wajar bingung mau jadi apa. Jangan sampai merusak diri (tawuran, narkoba) hanya biar diterima teman."
])
+B("Bab 2: Belajar Efektif — Komplit",[
M("Gaya Belajar")+": Visual (lihat gambar/video, suka catatan warna), Auditori (dengar, suka diskusi/rekam), Kinestetik (praktek, gerak). Kenali gayamu, belajar jadi lebih cepat.",
M("Teknik")+": Pomodoro: 25 menit fokus, 5 menit istirahat, ulang 4x lalu istirahat panjang 15-30 menit. Active recall: tutup buku, coba jawab dari ingatan. Spaced repetition: ulang hari ke-1, ke-3, ke-7. Feynman: jelaskan ke orang lain dengan bahasa sederhana.",
M("Manajemen Waktu")+": Buat jadwal, kerjakan yang sulit saat masih segar (pagi), jangan SKS. Jauhi HP: matikan notif, taruh jauh.",
M("Motivasi")+": Tujuan jelas (mau masuk kuliah apa/kerja apa), reward kecil setelah belajar, lingkungan positif, jangan bandingkan diri terus."
])
+B("Bab 3: Stres & Emosi — Komplit",[
M("Stres")+": Reaksi tubuh saat tertekan: pusing, susah tidur, mudah marah, tidak nafsu makan. Penyebab: tugas menumpuk, masalah teman/keluarga, takut ujian. Stres ringan wajar, bahkan bisa bikin semangat. Kalau berlebihan & lama, bahaya.",
M("Cara Kelola")+": 1) Cerita ke orang dipercaya (guru BK, orang tua), 2) Olahraga, 3) Tarik napas dalam (4 detik tarik, tahan 4, hembus 6), 4) Tulis jurnal, 5) Tidur cukup, 6) Kurangi kafein & begadang, 7) Pecah tugas besar jadi kecil.",
M("Emosi")+": Kenali emosi: marah, sedih, takut, senang itu normal. Jangan dipendam, jangan dilampiaskan dengan merusak. Teknik: STOP (Stop, Tarik napas, Observasi, Pilih respon).",
M("Kapan ke Guru BK?")+": Kalau sedih >2 minggu, ada pikiran menyakiti diri, dibully, kecanduan game/HP, masalah keluarga berat. Guru BK itu rahasia."
])
+B("Bab 4: Karir — Komplit",[
M("Pilih Karir")+": Pertimbangkan 4: Minat (suka apa), Bakat (jago apa), Kemampuan (nilai apa yang bagus), Peluang (pekerjaan apa yang dibutuhkan). Jangan hanya ikut teman / gaji besar.",
M("Jalur Setelah SMA")+": 1) Kuliah (universitas, politeknik), 2) Kerja langsung, 3) Wirausaha, 4) Kursus/pelatihan (BLK, kursus komputer, bahasa). Semua mulia.",
M("Soft Skill")+": Komunikasi, kerjasama, jujur, disiplin, tanggung jawab, manajemen waktu, bisa komputer & bahasa Inggris. Ini yang dicari perusahaan selain nilai.",
M("Rencana")+": Buat target: 1 tahun, 5 tahun, 10 tahun. Contoh: Tahun ini lulus dengan nilai baik → kuliah jurusan X → magang → kerja/usaha."
])
+B("Bab 5: Bullying — Komplit",[
M("Bullying")+": Perundungan berulang & disengaja, ada ketidakseimbangan kekuatan. Bentuk: fisik (pukul), verbal (ejek, hina), sosial (dikucilkan, gosip), cyber (di sosmed, sebar foto, hujat). Bukan bercanda kalau yang dibully sakit hati terus.",
M("Dampak")+": Korban: minder, takut sekolah, depresi, nilai turun. Pelaku: bisa kena sanksi, hukum, kebiasaan buruk terbawa dewasa. Penonton yang diam juga ikut salah.",
M("Cara Hadapi")+": 1) Jangan balas kekerasan, 2) Bilang tegas 'Stop, saya tidak suka', 3) Jauhi pelaku, 4) Simpan bukti (screenshot, saksi), 5) Lapor guru BK / orang tua — MELAPOR BUKAN PENGADU, tapi melindungi diri. 6) Cari teman suportif.",
M("Pergaulan Sehat")+": Pilih teman yang mendukung kebaikan, berani bilang tidak pada ajakan buruk (rokok, tawuran, bolos), saling menghargai."
])},
sejarah:{t:"🏛️ BUPENA Sejarah",
c:"5 Bab • Komplit",w:"#795548",isi:
B("Bab 1: Masuknya Islam — Komplit",[
M("Jalur")+": 1) Perdagangan: pedagang Gujarat, Arab, Persia dagang + dakwah, menikah dengan penduduk. 2) Perkawinan: pedagang menikah anak raja, keluarga ikut Islam. 3) Dakwah: Wali Songo di Jawa, ulama di Sumatera. 4) Pesantren/pendidikan. 5) Tasawuf: ajaran damai, mudah diterima. 6) Politik: raja masuk Islam, rakyat ikut.",
M("Bukti")+": Batu nisan Malik Ibrahim di Gresik (1419, tertua), Masjid Demak, Masjid Kudus (menara mirip candi = akulturasi), catatan Tome Pires.",
M("Akulturasi")+": Islam masuk tidak menghapus budaya lama, tapi menyatu: wayang dipakai dakwah (Sunan Kalijaga), gamelan, sekaten, masjid beratap tumpang (mirip meru Hindu), kaligrafi."
])
+B("Bab 2: Kerajaan Islam — Komplit",[
M("Demak")+": Kerajaan Islam pertama di Jawa (1478-1546), pendiri Raden Patah. Pelabuhan ramai, pusat penyebaran Islam. Peninggalan: Masjid Agung Demak, Soko Guru.",
M("Aceh")+": Di ujung Sumatera, pusat dagang & ilmu, melawan Portugis. Sultan terkenal: Iskandar Muda (1607-1636, masa keemasan). Peninggalan: Masjid Baiturrahman.",
M("Mataram Islam")+": Sultan Agung (1613-1645) menyerang VOC di Batavia 2x, menyatukan Jawa, membuat kalender Jawa-Islam. Peninggalan: Masjid Gedhe Kauman, Makam Imogiri.",
M("Gowa-Tallo")+": Sultan Hasanuddin (Ayam Jantan dari Timur) melawan VOC, kalah lewat Perjanjian Bongaya 1667.",
M("Ternate & Tidore")+": Kerajaan rempah (cengkeh, pala), rebutan VOC, Portugis, Spanyol."
])
+B("Bab 3: VOC & Kolonial — Komplit",[
M("VOC")+": Perusahaan dagang Belanda, berdiri 1602, bermarkas di Batavia. Punya hak: monopoli, punya tentara, cetak uang, buat perjanjian, bangun benteng. Disebut 'negara dalam negara'.",
M("Monopoli")+": Hanya VOC boleh beli rempah, harga dipatok murah, petani tidak boleh jual ke lain. Pelanggar dihukum / tanaman dimusnahkan (Hongi Tochten di Banda).",
M("Bangkrut 1799")+": Sebab: korupsi, biaya perang besar, persaingan Inggris & Prancis, pegawai hidup mewah, utang menumpuk. Aset diambil Kerajaan Belanda.",
M("Tanam Paksa 1830-1870")+": Van den Bosch. Rakyat wajib tanam tanaman ekspor (kopi, tebu, nila) 20% tanah / 66 hari kerja. Akibat: rakyat kelaparan, Belanda untung besar. Dikritik Multatuli (Max Havelaar).",
M("Politik Etis 1901")+": Balas budi: irigasi, emigrasi (transmigrasi), edukasi (sekolah untuk pribumi). Efek samping: lahir kaum terpelajar yang sadar nasionalisme → pergerakan nasional."
])
+B("Bab 4: Perlawanan — Komplit",[
M("Pattimura 1817")+": Thomas Matulessy, melawan Belanda karena monopoli & pajak. Benteng Duurstede direbut. Ditangkap & dihukum gantung.",
M("Diponegoro 1825-1830")+": Perang Jawa, paling besar & mahal bagi Belanda. Sebab: Belanda buat jalan lewat makam leluhur, pajak, campur urusan keraton. Diponegoro ditangkap dengan tipu muslihat di Magelang, dibuang ke Makassar.",
M("Imam Bonjol 1821-1837")+": Perang Padri di Sumbar: Padri (ulama) vs Adat → Belanda ikut campur. Imam Bonjol ditangkap & dibuang.",
M("Cut Nyak Dien")+": Perang Aceh (1873-1904). Setelah suami gugur, lanjut perang gerilya di hutan, ditangkap karena sakit, dibuang ke Sumedang.",
M("Kartini")+": Perjuangan lewat pendidikan & surat, bukan perang. Buku 'Habis Gelap Terbitlah Terang'."
])
+B("Bab 5: Pergerakan — Komplit",[
M("Budi Utomo 20 Mei 1908")+": Organisasi pergerakan pertama, dr. Soetomo, dr. Wahidin. Fokus: pendidikan & kebudayaan. Tanggal ini jadi Hari Kebangkitan Nasional.",
M("Sarekat Islam")+": Awalnya Sarekat Dagang Islam (1911, Haji Samanhudi) untuk lindungi pedagang pribumi. Jadi organisasi massa besar, dipimpin H.O.S. Tjokroaminoto.",
M("Indische Partij 1912")+": Douwes Dekker, Suwardi Suryaningrat (Ki Hajar Dewantara), Cipto Mangunkusumo. Pertama yang terang-terangan mau merdeka. Dibubarkan Belanda.",
M("Sumpah Pemuda 28 Okt 1928")+": Kongres Pemuda II di Jakarta. Isi: 1) Satu tanah air: Indonesia, 2) Satu bangsa: Indonesia, 3) Satu bahasa: Indonesia.",
M("Pergerakan Lain")+": PNI (Soekarno, 1927), Muhammadiyah (1912, Ahmad Dahlan), NU (1926, Hasyim Asy'ari), Taman Siswa (1922, Ki Hajar Dewantara), Gerakan Wanita, Jong Java.",
M("Menuju Merdeka")+": Jepang 1942-1945 (romusha), BPUPKI (29 Mei-1 Juni 1945), PPKI (7 Agustus 1945), Bom Hiroshima-Nagasaki Agustus 1945, Proklamasi 17 Agustus 1945."
])},
pkwu:{t:"💡 BUPENA PKWU",
c:"5 Bab • Komplit",w:"#ff8f00",isi:
B("Bab 1: Wirausaha — Komplit",[
M("Wirausaha")+": Orang yang berani ambil risiko untuk buat usaha baru yang bernilai. Wira=berani, Usaha=kegiatan. Beda dengan pedagang: pedagang hanya jual-beli, wirausaha menciptakan nilai baru (inovasi).",
M("Ciri")+": Kreatif & inovatif, Berani ambil risiko terukur, Mandiri & percaya diri, Jujur & tanggung jawab, Pantang menyerah, Bisa lihat peluang, Komunikatif.",
M("Fungsi")+": Buka lapangan kerja, kurangi pengangguran, tambah pendapatan negara (pajak), majukan ekonomi, ciptakan produk baru.",
M("Motivasi")+": Ingin bebas, ingin kaya, ingin bantu orang, hobi jadi cuan, tidak suka diperintah."
])
+B("Bab 2: Ide & Peluang — Komplit",[
M("Sumber Ide")+": Hobi (suka masak → jual makanan), Masalah sehari-hari (susah cari sarapan → jual sarapan), Tren (apa yang lagi viral), Kebutuhan yang belum terpenuhi, Pengalaman, Media sosial.",
M("Peluang Bagus")+": Ada yang butuh, belum banyak saingan, modal terjangkau, bisa untung, sesuai kemampuan. Cara cek: tanya teman (apakah mau beli?), survei kecil, lihat kompetitor.",
M("SWOT")+": Strength (kelebihan dalam), Weakness (kekurangan dalam), Opportunity (peluang luar), Threat (ancaman luar). Contoh: Strength=jago masak, Weakness=modal kecil, Opportunity=banyak anak kos lapar, Threat=banyak warung saingan.",
M("Validasi")+": Jangan langsung produksi banyak! Coba jual sedikit dulu (pre-order), lihat respon. Kalau laku, baru tambah."
])
+B("Bab 3: Kerajinan & Rekayasa — Komplit",[
M("Kerajinan")+": Produk buatan tangan, mengutamakan keindahan & keterampilan. Bahan: kayu, bambu, kain, tanah liat, kertas, limbah. Contoh: tas rajut, pot dari botol bekas, gantungan resin.",
M("Rekayasa")+": Produk teknologi / tepat guna. Contoh: alat penyiram otomatis, lampu tenaga surya, alat pemotong singkong. Mengutamakan fungsi & teknologi.",
M("Proses")+": 1) Cari ide, 2) Desain/sketsa, 3) Pilih bahan, 4) Buat prototipe, 5) Uji coba, 6) Perbaiki, 7) Produksi, 8) Kemas, 9) Jual.",
M("Desain")+": Harus: fungsional (berguna), estetis (indah), aman, nyaman, harga terjangkau. Prinsip: kontras, repetisi, keseimbangan."
])
+B("Bab 4: Budidaya — Komplit",[
M("Budidaya")+": Memelihara makhluk hidup untuk diambil hasilnya. Contoh: lele, ayam, tanaman hidroponik, jamur tiram.",
M("Tahapan")+": 1) Perencanaan (pilih komoditas, modal, pasar), 2) Persiapan (lahan, bibit, pakan, alat), 3) Pemeliharaan (kasih makan, siram, obat, jaga kebersihan), 4) Panen (tepat waktu), 5) Pascapanen (sortir, kemas, simpan), 6) Pemasaran.",
M("Faktor Berhasil")+": Bibit unggul, pakan/pupuk tepat, air cukup, kebersihan kandang/lahan, pengendalian hama, catatan keuangan.",
M("Hidroponik")+": Tanam tanpa tanah, pakai air + nutrisi. Kelebihan: hemat lahan, bersih, cepat panen. Cocok untuk kota. Contoh: selada, pakcoy, kangkung."
])
+B("Bab 5: Pemasaran & Keuangan — Komplit",[
M("4P")+": 1) Product (kualitas, kemasan, merek), 2) Price (harga: jangan terlalu murah/mahal, hitung modal), 3) Place (dimana jual, online/offline), 4) Promotion (sosmed, diskon, testimoni, endorse).",
H("Harga Jual")+": Harga Jual = Biaya Produksi + Keuntungan. Biaya: bahan + tenaga + listrik + kemasan + ongkir. Jangan lupa hitung tenaga sendiri!",
H("Untung")+": Untung = Harga Jual - Biaya Total. Kalau negatif → rugi.",
H("BEP")+": Titik impas, tidak untung tidak rugi. BEP (unit) = Biaya Tetap / (Harga - Biaya Variabel per unit). Contoh: Biaya tetap 100.000, harga 10.000, biaya variabel 6.000 → BEP = 100.000/4.000 = 25 unit. Harus jual >25 baru untung.",
M("Promosi")+": Foto produk bagus, video cara pakai, testimoni, giveaway, kolaborasi, live TikTok/IG, WhatsApp Business, marketplace (Shopee, Tokopedia).",
M("Laporan")+": Catat: pemasukan, pengeluaran, untung/rugi tiap minggu. Ini yang bikin usaha bisa berkembang, bukan cuma feeling."
])},
seni:{t:"🎨 BUPENA Seni",
c:"5 Bab • Komplit",w:"#d81b60",isi:
B("Bab 1: Seni Rupa — Komplit",[
M("Unsur")+": Titik, Garis, Bidang, Bentuk, Warna, Tekstur, Ruang, Gelap-Terang.",
M("Prinsip")+": Kesatuan, Keseimbangan (simetris/asimetris), Irama, Kontras, Gradasi, Proporsi, Keselarasan, Penekanan.",
M("2D")+": Hanya panjang & lebar. Contoh: lukisan, gambar, poster, batik, fotografi.",
M("3D")+": Panjang, lebar, tinggi/volume. Contoh: patung, keramik, instalasi, arsitektur. Bisa dilihat dari semua arah.",
M("Aliran")+": Realisme (mirip asli), Naturalisme (alam), Impresionisme (kesan cahaya), Ekspresionisme (perasaan), Kubisme (geometris, Picasso), Abstrak (tidak mirip nyata), Surealisme (mimpi, Dali), Pop Art (budaya pop).",
M("Teknik")+": Aquarel (cat air), Plakat (cat tebal), Pointilis (titik-titik), Arsir (garis), Mozaik, Kolase (tempel bahan), Cetak (sablon)."
])
+B("Bab 2: Seni Musik — Komplit",[
M("Unsur")+": Melodi (rangkaian nada), Ritme (pola ketukan), Harmoni (paduan nada), Tempo (cepat-lambat: largo lambat, andante sedang, allegro cepat, presto sangat cepat), Dinamika (keras-lembut: piano lembut, forte keras), Timbre (warna suara).",
M("Tradisional")+": Gamelan (Jawa-Bali), Angklung (Sunda, bambu, digoyang), Sasando (NTT), Tifa (Papua), Kolintang (Sulawesi), Sampek (Kalimantan).",
M("Modern")+": Gitar, piano, drum, bass, keyboard, biola, saksofon.",
M("Jenis")+": Tradisional, pop, rock, jazz, dangdut, keroncong, klasik, hip hop. Lagu wajib: Indonesia Raya, Garuda Pancasila. Lagu daerah: Ampar-Ampar Pisang (Kalsel), Bungong Jeumpa (Aceh), Yamko Rambe Yamko (Papua)."
])
+B("Bab 3: Seni Tari — Komplit",[
M("Unsur")+": Gerak (wiraga), Iringan (wirama), Rasa (wirasa), Tata rias & busana, Panggung, Properti.",
M("Jenis")+": Tradisional (Saman Aceh - tepuk kompak, Kecak Bali - cak cak cak, Jaipong Jabar, Piring Minang, Legong Bali, Serimpi Jawa), Kreasi Baru, Modern (breakdance, hip hop), Balet.",
M("Fungsi")+": Hiburan, upacara/ritual, pendidikan, pergaulan, terapi.",
M("Saman")+": Dari Aceh, 1 syair, gerakan kompak, tanpa alat musik, hanya tepuk + nyanyi. Sudah diakui UNESCO."
])
+B("Bab 4: Teater — Komplit",[
M("Unsur")+": Naskah, Pemain/Aktor, Sutradara (yang mengatur), Penata panggung, Tata cahaya, Tata suara, Kostum, Penonton.",
M("Jenis")+": Tradisional (Wayang, Ludruk Jatim, Ketoprak Jateng, Randai Sumbar, Lenong Betawi), Modern (drama, musikal), Pantomim (tanpa suara, hanya gerak), Monolog (1 orang).",
M("Teknik Akting")+": Olah tubuh (gerak), Olah vokal (suara jelas, intonasi), Olah rasa (menghayati emosi), Improvisasi (spontan), Blocking (posisi di panggung).",
M("Naskah")+": Dialog, Prolog (pembuka), Epilog (penutup), Babak, Adegan."
])
+B("Bab 5: Desain — Komplit",[
M("Prinsip")+": Kontras (beda biar menonjol), Repetisi (pengulangan biar konsisten), Alignment (rata biar rapi), Proximity (yang berhubungan didekatkan) = CRAP. Tambah: Hierarki, White space.",
M("Warna")+": Primer (merah, kuning, biru), Sekunder (oranye, hijau, ungu), Tersier (campuran). Hangat (merah, oranye) = semangat. Dingin (biru, hijau) = tenang. Komplementer (berlawanan) bikin kontras kuat.",
M("Tipografi")+": Serif (ada kaki, Times New Roman, formal), Sans-serif (tanpa kaki, Arial, modern), Script (tulisan tangan), Display (hiasan). Jangan pakai >2-3 jenis font dalam 1 desain.",
M("Aplikasi")+": Poster, Logo, Kemasan, Feed Instagram, Banner, Brosur, Undangan, UI Aplikasi."
])},
geografi:{t:"🌍 BUPENA Geografi",
c:"6 Bab • Komplit",w:"#388e3c",isi:
B("Bab 1: Flora Fauna — Komplit",[
M("Garis Wallace")+": Antara Kalimantan/Sulawesi & Bali/Lombok. Memisahkan fauna Asiatis (barat) & Peralihan (tengah). Dinamai Alfred Russel Wallace.",
M("Garis Weber")+": Antara Sulawesi & Maluku/Papua. Memisahkan Peralihan & Australis.",
M("Asiatis")+": Gajah, Harimau Sumatera, Orangutan, Badak, Bekantan. Ciri: mamalia besar, mirip Asia. Wilayah: Sumatera, Jawa, Kalimantan, Bali.",
M("Peralihan")+": Anoa, Komodo, Babirusa, Burung Maleo, Kuskus. Ciri: campuran Asia+Australia, banyak endemik. Wilayah: Sulawesi, Nusa Tenggara, Maluku.",
M("Australis")+": Kanguru, Cendrawasih, Kasuari, Kakatua. Ciri: berkantung (marsupial), burung warna-warni. Wilayah: Papua.",
M("Flora")+": Barat: hutan hujan tropis lebat (meranti). Tengah: campuran, banyak anggrek. Timur: hutan sagu, kayu putih, matoa.",
M("Faktor Persebaran")+": Iklim (curah hujan), tanah, ketinggian, sejarah geologi (dulu Indonesia pernah nyambung ke Asia/Australia saat zaman es)."
])
+B("Bab 2: SDA — Komplit",[
M("Dapat Diperbarui")+": Bisa tumbuh lagi / tidak habis. Contoh: hutan, air, tanah, hewan, tumbuhan, matahari, angin, panas bumi. Tapi kalau dipakai berlebihan, tetap bisa habis (hutan gundul, air tercemar).",
M("Tidak Dapat Diperbarui")+": Habis kalau dipakai terus, pembentukannya jutaan tahun. Contoh: minyak, batu bara, gas, emas, timah, nikel, besi. Harus hemat & cari pengganti.",
M("SDA Energi")+": Minyak (Riau, Kalimantan), Batu bara (Kalimantan), Gas (Natuna), Panas bumi (Jabar), Air (PLTA), Matahari (PLTS), Angin (PLTB). Indonesia kaya panas bumi karena di Ring of Fire.",
M("Pengelolaan")+": Berkelanjutan (jangan habiskan untuk generasi sekarang saja), hemat, daur ulang, reboisasi, jaga lingkungan. Tambang harus reklamasi (tanam lagi)."
])
+B("Bab 3: Mitigasi Bencana — Komplit",[
M("Mitigasi")+": Usaha kurangi risiko bencana. 1) Pra-bencana: edukasi, peta rawan, latih evakuasi, bangunan tahan gempa, tanam mangrove. 2) Saat: evakuasi, selamatkan diri, ikuti BPBD, jangan panik. 3) Pasca: rehabilitasi, rekonstruksi, trauma healing, bantuan.",
M("Siklus")+": Pencegahan → Kesiapsiagaan → Tanggap Darurat → Pemulihan.",
M("Peran")+": Pemerintah (BPBD, BMKG), sekolah (simulasi), masyarakat (siaga), keluarga (tas siaga: air, makanan, obat, dokumen, senter)."
])
+B("Bab 4: Bencana — Komplit",[
M("Geologi")+": Gempa (tektonik: lempeng bergeser, vulkanik: gunung meletus), Tsunami (gelombang besar setelah gempa bawah laut), Letusan gunung (lava, abu, lahar), Longsor.",
M("Ring of Fire")+": Jalur gunung berapi di Pasifik. Indonesia di tengahnya, punya 127 gunung api aktif. Makanya sering gempa & letusan, tapi tanahnya subur.",
M("Hidrometeorologi")+": Banjir, Kekeringan, Puting beliung, Badai, Kebakaran hutan. Disebabkan cuaca + ulah manusia (hutan gundul, sampah, pemanasan global).",
M("Tanda")+": Gempa: hewan gelisah, air sumur keruh. Tsunami: air laut surut tiba-tiba setelah gempa. Gunung: suara gemuruh, asap, hewan turun. Banjir: hujan deras lama + sungai meluap.",
M("Saat Gempa")+": Drop (jongkok), Cover (lindungi kepala di bawah meja), Hold On (pegang). Jangan pakai lift, jauhi kaca & bangunan. Di pantai setelah gempa kuat, lari ke tempat tinggi (tsunami)."
])
+B("Bab 5: Peta & Penginderaan — Komplit",[
M("Peta")+": Gambaran permukaan bumi di bidang datar, diperkecil dengan skala. Wajib: Judul, Skala, Legenda, Orientasi (mata angin, Utara), Garis tepi, Sumber, Tahun, Inset.",
M("Skala")+": Angka (1:100.000 artinya 1 cm di peta = 1 km di dunia). Garis (batang). Verbal (1 cm = 1 km). Makin besar skala, makin detail.",
M("Jenis")+": Umum (dunia, jalan), Tematik (curah hujan, tambang, kepadatan penduduk).",
M("Proyeksi")+": Cara pindahkan bumi bulat ke datar, pasti ada distorsi. Silinder (Mercator, pelayaran), Kerucut (lintang tengah), Azimut (kutub).",
M("Penginderaan Jauh")+": Ambil data dari jauh (satelit, pesawat, drone) tanpa sentuh langsung. Hasil: foto udara, citra satelit. Manfaat: pantau banjir, hutan, kota. Contoh: Google Maps, citra BMKG.",
M("SIG")+": Sistem Informasi Geografis: komputer untuk simpan, olah, analisis data peta. Layer: jalan, sungai, penduduk, dll bisa ditumpuk."
])
+B("Bab 6: Penduduk & Mobilitas — Komplit",[
M("Penduduk")+": Jumlah, persebaran, komposisi (umur, jenis kelamin, pendidikan, pekerjaan). Indonesia penduduk ke-4 terbesar dunia, paling padat di Jawa (60% penduduk di Jawa).",
M("Piramida")+": Muda (melebar bawah, banyak anak, negara berkembang), Stasioner (hampir sama), Tua (melebar atas, banyak lansia, negara maju seperti Jepang).",
M("Urbanisasi")+": Desa → kota. Sebab: kota ada kerja, sekolah, hiburan (pull), desa susah kerja (push). Dampak: kota padat, macet, kumuh, tapi ekonomi maju.",
M("Transmigrasi")+": Perpindahan resmi dari padat (Jawa) ke jarang (Kalimantan, Sumatera, Papua) dibantu pemerintah. Tujuan: pemerataan, buka lahan.",
M("Migrasi")+": Imigrasi (masuk), Emigrasi (keluar), Remigrasi (balik). Sirkuler (pulang-pergi), Komuter (tiap hari, Bekasi-Jakarta).",
M("Masalah")+": Pengangguran, kemiskinan, kepadatan, sampah, banjir. Solusi: pemerataan pembangunan, lapangan kerja di desa, KB, pendidikan."
])},
sosiologi:{t:"👥 BUPENA Sosiologi",
c:"6 Bab • Komplit",w:"#6a1b9a",isi:
B("Bab 1: Kelompok Sosial — Komplit",[
M("Primer")+": Akrab, tatap muka, lama, emosional, bukan materi. Contoh: keluarga, sahabat dekat. Cooley.",
M("Sekunder")+": Formal, tidak akrab, tujuan tertentu. Contoh: sekolah, perusahaan, partai.",
M("In-Group & Out-Group")+": In-group = kelompok kita ('kami'), Out-group = kelompok luar ('mereka'). Bisa timbul fanatisme & prasangka kalau berlebihan.",
M("Kelompok Acuan")+": Jadi patokan / panutan. Contoh: idol, influencer.",
M("Kerumunan")+": Kumpulan orang sementara, tidak terstruktur. Contoh: penonton konser, orang di pasar."
])
+B("Bab 2: Interaksi Sosial — Komplit",[
M("Syarat")+": 1) Kontak sosial (bertemu langsung / lewat media), 2) Komunikasi (ada pesan yang dipahami). Tanpa keduanya, belum interaksi.",
M("Asosiatif")+": Kerja sama (gotong royong), Akomodasi (menyesuaikan, mengalah), Asimilasi (2 budaya jadi 1 baru), Akulturasi (budaya baru diterima tapi lama tetap ada, Islam + wayang).",
M("Disosiatif")+": Persaingan (lomba sehat), Kontravensi (tidak suka diam-diam, gosip), Konflik (perang, tawuran).",
M("Faktor")+": Imitasi (meniru), Sugesti, Identifikasi (ingin jadi seperti idol), Simpati, Empati, Motivasi."
])
+B("Bab 3: Konflik & Penyelesaian — Komplit",[
M("Konflik")+": Pertentangan karena beda kepentingan, nilai, pendapat, sumber daya. Tidak selalu buruk, bisa bikin perubahan positif kalau diselesaikan baik.",
M("Mediasi")+": Pihak ketiga NETRAL bantu damai, tapi tidak memutuskan. Contoh: guru BK mediasi 2 siswa.",
M("Konsiliasi")+": Pihak ketiga mempertemukan & memberi saran, keputusan tetap di pihak yang konflik.",
M("Arbitrase")+": Pihak ketiga (arbiter) yang DIPILIH kedua pihak, keputusannya MENGIKAT. Contoh: sengketa bisnis.",
M("Ajudikasi")+": Lewat pengadilan, hakim memutuskan, mengikat & ada sanksi. Contoh: kasus pidana.",
M("Kompromi")+": Kedua pihak sama-sama mengalah sedikit, ketemu di tengah. Toleransi: membiarkan perbedaan. Koersi: paksaan (cara terakhir).",
H("Trik")+": Mediasi=dibantu damai, tidak memutus. Arbitrase=memutus, mengikat, bukan pengadilan. Ajudikasi=pengadilan."
])
+B("Bab 4: Stratifikasi & Mobilitas — Komplit",[
M("Stratifikasi")+": Lapisan: atas, menengah, bawah. Berdasarkan: kekayaan, kekuasaan, kehormatan/pendidikan, keturunan.",
M("Sifat")+": Terbuka (bisa pindah kelas, Indonesia, Amerika), Tertutup (tidak bisa pindah, kasta dulu), Campuran.",
M("Vertikal")+": Pindah kelas: naik (karyawan jadi manajer) atau turun (kaya jadi miskin karena bangkrut).",
M("Horizontal")+": Pindah tapi kelas sama. Contoh: pindah kerja gaji sama, pindah guru Jakarta ke Bandung.",
M("Antargenerasi")+": Anak beda kelas dengan orang tua. Contoh: orang tua petani, anak jadi dokter.",
M("Saluran")+": Pendidikan, Pekerjaan, Perkawinan, Organisasi, Kekayaan, Tentara/Politik. Pendidikan adalah saluran paling adil."
])
+B("Bab 5: Lembaga Sosial — Komplit",[
M("Keluarga")+": Reproduksi, sosialisasi, ekonomi, perlindungan, pendidikan, kasih sayang. Inti (ayah-ibu-anak), besar (kakek-nenek-paman).",
M("Pendidikan")+": Ajari ilmu, keterampilan, nilai. Formal: sekolah. Nonformal: kursus. Informal: keluarga.",
M("Agama")+": Ajari iman, moral, pedoman hidup. Contoh: masjid, gereja, pura, vihara.",
M("Ekonomi")+": Produksi, distribusi, konsumsi. Contoh: pasar, bank, koperasi, e-commerce.",
M("Politik")+": Atur kekuasaan, buat aturan, jaga ketertiban. Contoh: pemerintah, DPR, partai, pemilu.",
M("Hukum")+": Tegakkan hukum, keadilan. Contoh: polisi, jaksa, pengadilan, KPK."
])
+B("Bab 6: Penyimpangan — Komplit",[
M("Penyimpangan")+": Perilaku melanggar norma/nilai. Tidak selalu jahat: positif (terlalu rajin) juga ada. Negatif: mencuri, tawuran, narkoba.",
M("Penyebab")+": Sosialisasi tidak sempurna, tekanan teman, anomie (bingung karena norma tidak jelas), label (dicap nakal terus jadi nakal beneran), ekonomi, lingkungan.",
M("Jenis")+": Primer (sekali-sekali, bolos 1x), Sekunder (berulang, jadi kebiasaan, dicap penyimpang), Individu, Kelompok (geng).",
M("Pengendalian")+": Preventif (mencegah sebelum terjadi): pendidikan, nasihat, penyuluhan, patroli. Represif (setelah terjadi): teguran, hukuman, denda, penjara, skorsing.",
M("Cara")+": Formal (hukum, polisi, sekolah), Informal (teguran orang tua, dikucilkan), Persuasif (ajakan baik), Koersif (paksaan)."
])},
informatika:{t:"💻 BUPENA Informatika",
c:"6 Bab • Komplit",w:"#0288d1",isi:
B("Bab 1: Berpikir Komputasional — Komplit",[
M("Dekomposisi")+": Pecah masalah besar jadi kecil. Contoh: buat aplikasi kasir → pecah jadi login, input barang, hitung total, cetak struk.",
M("Pola")+": Cari kesamaan. Contoh: 1,3,5,7 → polanya +2.",
M("Abstraksi")+": Ambil yang penting saja. Contoh: peta hanya tunjukkan jalan, bukan semua pohon.",
M("Algoritma")+": Langkah urut untuk selesaikan masalah. Harus: jelas, berurutan, ada awal & akhir. Contoh: resep masak."
])
+B("Bab 2: Sistem Komputer — Komplit",[
M("Hardware")+": Fisik. Input: keyboard, mouse, scanner. Proses: CPU (otak), RAM, Motherboard. Output: monitor, printer, speaker. Storage: HDD, SSD, flashdisk, cloud. CPU=otak, RAM=meja kerja (sementara), ROM=permanen, Storage=lemari.",
M("Software")+": Program. Sistem Operasi (Windows, Android, iOS, Linux). Aplikasi (Word, Canva). Bahasa pemrograman (Python, Java).",
M("Brainware")+": Pengguna: programmer, admin, user.",
M("Satuan")+": Bit (0/1), Byte (8 bit), KB, MB, GB, TB. Kecepatan CPU: Hz (GHz).",
M("Jaringan")+": LAN (gedung), MAN (kota), WAN (dunia, internet). Perangkat: router, switch, modem."
])
+B("Bab 3: Jaringan & Internet — Komplit",[
M("Internet")+": Jaringan global yang hubungkan komputer di dunia. Berasal dari ARPANET (1969).",
M("Protokol")+": HTTP/HTTPS (web, HTTPS lebih aman ada gembok), TCP/IP (kirim data), DNS (ubah nama jadi IP), FTP (kirim file), SMTP (email).",
M("IP Address")+": Alamat komputer. IPv4: 192.168.1.1. IPv6: lebih panjang.",
M("Domain")+": .com (komersial), .id (Indonesia), .go.id (pemerintah), .ac.id (akademi), .sch.id (sekolah), .org (organisasi).",
M("Keamanan")+": Jangan bagi password, pakai 2FA, jangan klik link sembarangan (phishing), cek HTTPS, update aplikasi, backup data.",
M("Dampak")+": Positif: belajar cepat, komunikasi mudah, bisnis online. Negatif: hoaks, cyberbullying, kecanduan, privasi bocor. Saring sebelum sharing."
])
+B("Bab 4: Algoritma & Pemrograman — Komplit",[
M("Struktur")+": 1) Sequence (urutan). 2) Selection (pilihan): IF-ELSE. Contoh: IF nilai>=75 THEN lulus ELSE remedial. 3) Repetition: FOR, WHILE.",
M("Flowchart")+": Oval (mulai/selesai), Persegi panjang (proses), Belah ketupat (keputusan IF), Jajar genjang (input/output), Panah (alur).",
M("Bahasa")+": Python (mudah, AI, web), Java (Android), JavaScript (web interaktif), C++ (game, cepat), Scratch (blok).",
M("Variabel & Tipe")+": Variabel=wadah. Integer (bulat), Float (desimal), String (teks), Boolean (True/False).",
M("Debugging")+": Cari & perbaiki error. Syntax (salah tulis), Logic (hasil salah), Runtime (crash saat jalan)."
])
+B("Bab 5: Data & Informasi — Komplit",[
M("Data")+": Fakta mentah, belum diolah. Contoh: 7,8,9. Informasi: data yang sudah diolah jadi bermakna. Contoh: rata-rata 8,5.",
M("Basis Data")+": Kumpulan data terstruktur. Tabel, baris (record), kolom (field). Contoh: tabel siswa: NIS, Nama, Kelas. DBMS: MySQL, PostgreSQL.",
M("Big Data")+": Data sangat besar, cepat, beragam (teks, foto, video). Contoh: TikTok, Gojek. Manfaat: prediksi tren.",
M("Visualisasi")+": Bar chart (bandingkan), Line chart (tren), Pie chart (persentase), Scatter (hubungan).",
M("Privasi")+": Nama, alamat, NIK, password, foto. Jangan sebar sembarangan. UU ITE & UU PDP melindungi data pribadi."
])
+B("Bab 6: Etika Digital — Komplit",[
M("Positif")+": Belajar mudah, kerja remote, UMKM jualan online, telemedicine.",
M("Negatif")+": Hoaks, ujaran kebencian, cyberbullying, kecanduan, privasi bocor, penipuan, plagiarisme.",
M("Etika")+": 1) Jangan plagiat (cantumkan sumber), 2) Jangan sebar hoaks (cek dulu), 3) Hargai karya (hak cipta), 4) Jaga privasi orang, 5) Komentar sopan, 6) Jangan hack.",
M("Hak Cipta")+": Lagu, film, buku, software dilindungi. Tidak boleh bajak/reupload tanpa izin. Pakai yang legal / Creative Commons.",
M("Jejak Digital")+": Semua yang kita posting/klik terekam & sulit dihapus. HRD/kampus bisa cek sosmed kamu. Posting yang baik-baik saja."
])},
rumusfisika:{t:"📐 Rumus Fisika",
c:"Rumus Kilat",w:"#7c4dff",isi:
B("Rumus Kilat Fisika — Komplit",[
H("GLB")+": s = v x t | v = s/t",
H("GLBB")+": v = v0 + a.t | s = v0.t + 1/2 a.t² | v² = v0² + 2.a.s",
H("Gaya")+": F = m x a | W = m x g",
H("Usaha")+": W = F x s x cos θ",
H("EK")+": 1/2 m v²",
H("EP")+": m g h | EM = EK + EP",
H("Daya")+": P = W/t = F x v",
H("Momentum")+": p = m x v | I = F x Δt = Δp",
H("Tekanan")+": P = F/A | Ph = ρ x g x h",
H("Archimedes")+": Fa = ρ x g x Vcelup",
H("Debit")+": Q = V/t = A x v",
H("Melingkar")+": v = ω r | a = v²/r | F = m v²/r"
])},
rumusmatematika:{t:"🧮 Rumus Matematika",
c:"Rumus Kilat",w:"#0d47a1",isi:
B("Rumus Kilat Matematika — Komplit",[
H("Lingkaran")+": (x-a)²+(y-b)²=r² | x²+y²=r² | x²+y²+Ax+By+C=0",
H("Peluang")+": P(A)=n(A)/n(S) | P(A')=1-P(A) | P(A∪B)=P(A)+P(B)-P(A∩B)",
H("Mean")+": Σx/n | Median = nilai tengah | Modus = paling sering",
H("Determinan 2x2")+": det = a.d - b.c",
H("Invers 2x2")+": A⁻¹ = 1/det x [[d,-b],[-c,a]]",
H("Sisa")+": Sisa = P(k) jika dibagi (x-k)",
H("Fungsi")+": (f o g)(x) = f(g(x))",
H("Kuartil")+": Q1 25%, Q2 50%, Q3 75%"
])},
rumuskimia:{t:"⚗️ Rumus Kimia",
c:"Rumus Kilat",w:"#ec407a",isi:
B("Rumus Kilat Kimia — Komplit",[
H("Mol")+": massa/Mr | Partikel = mol x 6,02 x 10²³",
H("Volume STP")+": mol x 22,4 L | RTP = mol x 24,4 L",
H("Molaritas")+": mol/Volume(L) | Pengenceran: M1V1 = M2V2",
H("pH")+": -log[H+] | pH+pOH=14",
H("ΔH")+": Σ produk - Σ reaktan | ΔH = Σ energi putus - Σ energi bentuk",
H("Termokimia")+": Eksoterm ΔH (-) lepas panas, Endoterm ΔH (+) serap panas",
H("Laju")+": Naik 10°C → laju 2x lipat"
])}
};
pjok:{t:"⚽ BUPENA PJOK",c:"5 Bab • Komplit",w:"#1976d2",isi:
B("Bab 1: Bola Besar — Komplit",[
"Sepak Bola: 11 pemain, 2x45 menit, istirahat 15 menit. Teknik: passing, dribbling, shooting, heading, controlling, tackling. Posisi: kiper, bek, gelandang, penyerang. Pelanggaran: handsball, offside, foul = kartu kuning & merah.",
"Voli: 6 pemain, net putra 2,43 m, putri 2,24 m. Teknik: servis (bawah/atas/jump), passing bawah, passing atas (set up), smash, block, dig. Rally point: 25 poin, 3 set menang.",
"Basket: 5 pemain, 4x10 menit (FIBA). Teknik: dribbling, passing (chest, bounce, overhead), shooting (lay up, jump shot, free throw), rebound, pivot, block. Nilai: free throw 1, dalam garis 2, luar garis 3. Pelanggaran: travelling, double dribble, 3 detik, 24 detik harus shooting."
])
+B("Bab 2: Bola Kecil — Komplit",[
"Bulu Tangkis: Servis, lob (tinggi jauh), dropshot (jatuh dekat net), smash (keras menukik), drive (cepat datar), netting. Lapangan 13,4 x 6,1 m. Poin 21, rally point.",
"Tenis Meja: Bet, bola kecil, meja 2,74 x 1,525 m. Teknik: forehand, backhand, push, drive, spin (topspin, backspin), smash, servis. Poin 11, deuce kalau 10-10.",
"Kasti & Rounders: Kasti: memukul bola, lari ke pos. Rounders mirip, ada pemukul & pelambung. Melatih kerjasama & kecepatan."
])
+B("Bab 3: Atletik — Komplit",[
"Lari: Sprint 100m (start jongkok), 200m, 400m, 800m (menengah), 1500m+, maraton 42,195 km (daya tahan). Start: jongkok, melayang, berdiri. Finish: dada condong ke depan.",
"Lompat: Lompat jauh (awalan, tolakan 1 kaki, melayang, mendarat 2 kaki), Lompat tinggi (straddle, flop/Fosbury), Lompat galah.",
"Lempar: Tolak peluru (tolak, bukan lempar, dari leher), Lempar lembing, Lempar cakram, Lontar martil. Sudut terbaik sekitar 45 derajat.",
"Jalan Cepat: Satu kaki selalu kontak tanah, lutut lurus saat menapak. Beda dengan lari (ada fase melayang)."
])
+B("Bab 4: Senam — Komplit",[
"Senam Lantai: Tanpa alat. Roll depan, roll belakang, kayang, handstand, headstand, cartwheel (meroda), sikap lilin, salto. Prinsip: kelenturan, keseimbangan, kekuatan.",
"Senam Irama: Dengan iringan musik/hitungan, mengutamakan keindahan & kelenturan. Alat: pita, bola, simpai, gada.",
"Senam Ketangkasan: Pakai alat: palang, kuda-kuda, gelang-gelang. Melatih keberanian & kekuatan."
])
+B("Bab 5: Kebugaran — Komplit",[
"Kebugaran: Kemampuan tubuh melakukan aktivitas tanpa lelah berlebihan. Komponen: 1) Kekuatan (push up), 2) Daya tahan (lari 12 menit), 3) Kecepatan (sprint 50m), 4) Kelenturan (sit & reach), 5) Kelincahan (shuttle run), 6) Keseimbangan (stork stand), 7) Koordinasi, 8) Power (vertical jump).",
"Latihan: Prinsip: overload (bertahap naik), spesifitas (sesuai tujuan), reversibilitas (kalau berhenti, turun lagi), individual. Pemanasan = inti = pendinginan.",
"Gizi & Istirahat: Karbohidrat (energi), Protein (otot), Lemak (cadangan), Vitamin & Mineral, Air. Tidur 7-9 jam untuk remaja. Hindari rokok, alkohol, narkoba.",
"Penyakit: Obesitas (kurangi gula, olahraga), Anemia (makan zat besi), Dehidrasi (minum cukup)."
])},
bk:{t:"💬 BUPENA BK",c:"5 Bab • Komplit",w:"#7b1fa2",isi:
B("Bab 1: Konsep Diri — Komplit",[
"Konsep Diri: Cara kita memandang diri sendiri: siapa aku, apa kelebihan/kekurangan. Terdiri: gambaran diri (fisik), harga diri (apakah aku berharga), ideal diri (ingin jadi apa).",
"Harga Diri: Tinggi = percaya diri, berani coba, tidak mudah down. Rendah = minder, takut salah, mudah ikut-ikutan. Cara naikkan: kenali kelebihan, fokus proses, bergaul positif, catat prestasi kecil.",
"Identitas Remaja: Masa mencari jati diri (Erikson: identity vs role confusion). Wajar bingung mau jadi apa. Jangan sampai merusak diri (tawuran, narkoba) hanya biar diterima teman."
])
+B("Bab 2: Belajar Efektif — Komplit",[
"Gaya Belajar: Visual (lihat gambar/video, suka catatan warna), Auditori (dengar, suka diskusi/rekam), Kinestetik (praktek, gerak). Kenali gayamu, belajar jadi lebih cepat.",
"Teknik: Pomodoro: 25 menit fokus, 5 menit istirahat, ulang 4x lalu istirahat panjang 15-30 menit. Active recall: tutup buku, coba jawab dari ingatan. Spaced repetition: ulang hari ke-1, ke-3, ke-7. Feynman: jelaskan ke orang lain dengan bahasa sederhana.",
"Manajemen Waktu: Buat jadwal, kerjakan yang sulit saat masih segar (pagi), jangan SKS. Jauhi HP: matikan notif, taruh jauh.",
"Motivasi: Tujuan jelas (mau masuk kuliah apa/kerja apa), reward kecil setelah belajar, lingkungan positif, jangan bandingkan diri terus."
])
+B("Bab 3: Stres & Emosi — Komplit",[
"Stres: Reaksi tubuh saat tertekan: pusing, susah tidur, mudah marah, tidak nafsu makan. Penyebab: tugas menumpuk, masalah teman/keluarga, takut ujian. Stres ringan wajar, bahkan bisa bikin semangat. Kalau berlebihan & lama, bahaya.",
"Cara Kelola: 1) Cerita ke orang dipercaya (guru BK, orang tua), 2) Olahraga, 3) Tarik napas dalam (4 detik tarik, tahan 4, hembus 6), 4) Tulis jurnal, 5) Tidur cukup, 6) Kurangi kafein & begadang, 7) Pecah tugas besar jadi kecil.",
"Emosi: Kenali emosi: marah, sedih, takut, senang itu normal. Jangan dipendam, jangan dilampiaskan dengan merusak. Teknik: STOP (Stop, Tarik napas, Observasi, Pilih respon).",
"Kapan ke Guru BK?: Kalau sedih lebih dari 2 minggu, ada pikiran menyakiti diri, dibully, kecanduan game/HP, masalah keluarga berat. Guru BK itu rahasia."
])
+B("Bab 4: Karir — Komplit",[
"Pilih Karir: Pertimbangkan 4: Minat (suka apa), Bakat (jago apa), Kemampuan (nilai apa yang bagus), Peluang (pekerjaan apa yang dibutuhkan). Jangan hanya ikut teman / gaji besar.",
"Jalur Setelah SMA: 1) Kuliah (universitas, politeknik), 2) Kerja langsung, 3) Wirausaha, 4) Kursus/pelatihan (BLK, kursus komputer, bahasa). Semua mulia.",
"Soft Skill: Komunikasi, kerjasama, jujur, disiplin, tanggung jawab, manajemen waktu, bisa komputer & bahasa Inggris. Ini yang dicari perusahaan selain nilai.",
"Rencana: Buat target: 1 tahun, 5 tahun, 10 tahun. Contoh: Tahun ini lulus dengan nilai baik = kuliah jurusan X = magang = kerja/usaha."
])
+B("Bab 5: Bullying — Komplit",[
"Bullying: Perundungan berulang & disengaja, ada ketidakseimbangan kekuatan. Bentuk: fisik (pukul), verbal (ejek, hina), sosial (dikucilkan, gosip), cyber (di sosmed, sebar foto, hujat). Bukan bercanda kalau yang dibully sakit hati terus.",
"Dampak: Korban: minder, takut sekolah, depresi, nilai turun. Pelaku: bisa kena sanksi, hukum, kebiasaan buruk terbawa dewasa. Penonton yang diam juga ikut salah.",
"Cara Hadapi: 1) Jangan balas kekerasan, 2) Bilang tegas Stop, saya tidak suka, 3) Jauhi pelaku, 4) Simpan bukti (screenshot, saksi), 5) Lapor guru BK / orang tua - MELAPOR BUKAN PENGADU, tapi melindungi diri. 6) Cari teman suportif.",
"Pergaulan Sehat: Pilih teman yang mendukung kebaikan, berani bilang tidak pada ajakan buruk (rokok, tawuran, bolos), saling menghargai."
])},
sejarah:{t:"🏛️ BUPENA Sejarah",c:"5 Bab • Komplit",w:"#795548",isi:
B("Bab 1: Masuknya Islam — Komplit",[
"Jalur: 1) Perdagangan: pedagang Gujarat, Arab, Persia dagang + dakwah, menikah dengan penduduk. 2) Perkawinan: pedagang menikah anak raja, keluarga ikut Islam. 3) Dakwah: Wali Songo di Jawa, ulama di Sumatera. 4) Pesantren/pendidikan. 5) Tasawuf: ajaran damai, mudah diterima. 6) Politik: raja masuk Islam, rakyat ikut.",
"Bukti: Batu nisan Malik Ibrahim di Gresik (1419, tertua), Masjid Demak, Masjid Kudus (menara mirip candi = akulturasi), catatan Tome Pires.",
"Akulturasi: Islam masuk tidak menghapus budaya lama, tapi menyatu: wayang dipakai dakwah (Sunan Kalijaga), gamelan, sekaten, masjid beratap tumpang (mirip meru Hindu), kaligrafi."
])
+B("Bab 2: Kerajaan Islam — Komplit",[
"Demak: Kerajaan Islam pertama di Jawa (1478-1546), pendiri Raden Patah. Pelabuhan ramai, pusat penyebaran Islam. Peninggalan: Masjid Agung Demak, Soko Guru.",
"Aceh: Di ujung Sumatera, pusat dagang & ilmu, melawan Portugis. Sultan terkenal: Iskandar Muda (1607-1636, masa keemasan). Peninggalan: Masjid Baiturrahman.",
"Mataram Islam: Sultan Agung (1613-1645) menyerang VOC di Batavia 2x, menyatukan Jawa, membuat kalender Jawa-Islam. Peninggalan: Masjid Gedhe Kauman, Makam Imogiri.",
"Gowa-Tallo: Sultan Hasanuddin (Ayam Jantan dari Timur) melawan VOC, kalah lewat Perjanjian Bongaya 1667.",
"Ternate & Tidore: Kerajaan rempah (cengkeh, pala), rebutan VOC, Portugis, Spanyol."
])
+B("Bab 3: VOC & Kolonial — Komplit",[
"VOC: Perusahaan dagang Belanda, berdiri 1602, bermarkas di Batavia. Punya hak: monopoli, punya tentara, cetak uang, buat perjanjian, bangun benteng. Disebut negara dalam negara.",
"Monopoli: Hanya VOC boleh beli rempah, harga dipatok murah, petani tidak boleh jual ke lain. Pelanggar dihukum / tanaman dimusnahkan (Hongi Tochten di Banda).",
"Bangkrut 1799: Sebab: korupsi, biaya perang besar, persaingan Inggris & Prancis, pegawai hidup mewah, utang menumpuk. Aset diambil Kerajaan Belanda.",
"Tanam Paksa 1830-1870: Van den Bosch. Rakyat wajib tanam tanaman ekspor (kopi, tebu, nila) 20 persen tanah / 66 hari kerja. Akibat: rakyat kelaparan, Belanda untung besar. Dikritik Multatuli (Max Havelaar).",
"Politik Etis 1901: Balas budi: irigasi, emigrasi (transmigrasi), edukasi (sekolah untuk pribumi). Efek samping: lahir kaum terpelajar yang sadar nasionalisme = pergerakan nasional."
])
+B("Bab 4: Perlawanan — Komplit",[
"Pattimura 1817: Thomas Matulessy, melawan Belanda karena monopoli & pajak. Benteng Duurstede direbut. Ditangkap & dihukum gantung.",
"Diponegoro 1825-1830: Perang Jawa, paling besar & mahal bagi Belanda. Sebab: Belanda buat jalan lewat makam leluhur, pajak, campur urusan keraton. Diponegoro ditangkap dengan tipu muslihat di Magelang, dibuang ke Makassar.",
"Imam Bonjol 1821-1837: Perang Padri di Sumbar: Padri (ulama) vs Adat = Belanda ikut campur. Imam Bonjol ditangkap & dibuang.",
"Cut Nyak Dien: Perang Aceh (1873-1904). Setelah suami gugur, lanjut perang gerilya di hutan, ditangkap karena sakit, dibuang ke Sumedang.",
"Kartini: Perjuangan lewat pendidikan & surat, bukan perang. Buku Habis Gelap Terbitlah Terang."
])
+B("Bab 5: Pergerakan — Komplit",[
"Budi Utomo 20 Mei 1908: Organisasi pergerakan pertama, dr. Soetomo, dr. Wahidin. Fokus: pendidikan & kebudayaan. Tanggal ini jadi Hari Kebangkitan Nasional.",
"Sarekat Islam: Awalnya Sarekat Dagang Islam (1911, Haji Samanhudi) untuk lindungi pedagang pribumi. Jadi organisasi massa besar, dipimpin H.O.S. Tjokroaminoto.",
"Indische Partij 1912: Douwes Dekker, Suwardi Suryaningrat (Ki Hajar Dewantara), Cipto Mangunkusumo. Pertama yang terang-terangan mau merdeka. Dibubarkan Belanda.",
"Sumpah Pemuda 28 Okt 1928: Kongres Pemuda II di Jakarta. Isi: 1) Satu tanah air: Indonesia, 2) Satu bangsa: Indonesia, 3) Satu bahasa: Indonesia.",
"Pergerakan Lain: PNI (Soekarno, 1927), Muhammadiyah (1912, Ahmad Dahlan), NU (1926, Hasyim Asyari), Taman Siswa (1922, Ki Hajar Dewantara), Gerakan Wanita, Jong Java.",
"Menuju Merdeka: Jepang 1942-1945 (romusha), BPUPKI (29 Mei-1 Juni 1945), PPKI (7 Agustus 1945), Bom Hiroshima-Nagasaki Agustus 1945, Proklamasi 17 Agustus 1945."
])},
pkwu:{t:"💡 BUPENA PKWU",c:"5 Bab • Komplit",w:"#ff8f00",isi:
B("Bab 1: Wirausaha — Komplit",[
"Wirausaha: Orang yang berani ambil risiko untuk buat usaha baru yang bernilai. Wira=berani, Usaha=kegiatan. Beda dengan pedagang: pedagang hanya jual-beli, wirausaha menciptakan nilai baru (inovasi).",
"Ciri: Kreatif & inovatif, Berani ambil risiko terukur, Mandiri & percaya diri, Jujur & tanggung jawab, Pantang menyerah, Bisa lihat peluang, Komunikatif.",
"Fungsi: Buka lapangan kerja, kurangi pengangguran, tambah pendapatan negara (pajak), majukan ekonomi, ciptakan produk baru.",
"Motivasi: Ingin bebas, ingin kaya, ingin bantu orang, hobi jadi cuan, tidak suka diperintah."
])
+B("Bab 2: Ide & Peluang — Komplit",[
"Sumber Ide: Hobi (suka masak = jual makanan), Masalah sehari-hari (susah cari sarapan = jual sarapan), Tren (apa yang lagi viral), Kebutuhan yang belum terpenuhi, Pengalaman, Media sosial.",
"Peluang Bagus: Ada yang butuh, belum banyak saingan, modal terjangkau, bisa untung, sesuai kemampuan. Cara cek: tanya teman (apakah mau beli?), survei kecil, lihat kompetitor.",
"SWOT: Strength (kelebihan dalam), Weakness (kekurangan dalam), Opportunity (peluang luar), Threat (ancaman luar). Contoh: Strength=jago masak, Weakness=modal kecil, Opportunity=banyak anak kos lapar, Threat=banyak warung saingan.",
"Validasi: Jangan langsung produksi banyak! Coba jual sedikit dulu (pre-order), lihat respon. Kalau laku, baru tambah."
])
+B("Bab 3: Kerajinan & Rekayasa — Komplit",[
"Kerajinan: Produk buatan tangan, mengutamakan keindahan & keterampilan. Bahan: kayu, bambu, kain, tanah liat, kertas, limbah. Contoh: tas rajut, pot dari botol bekas, gantungan resin.",
"Rekayasa: Produk teknologi / tepat guna. Contoh: alat penyiram otomatis, lampu tenaga surya, alat pemotong singkong. Mengutamakan fungsi & teknologi.",
"Proses: 1) Cari ide, 2) Desain/sketsa, 3) Pilih bahan, 4) Buat prototipe, 5) Uji coba, 6) Perbaiki, 7) Produksi, 8) Kemas, 9) Jual.",
"Desain: Harus: fungsional (berguna), estetis (indah), aman, nyaman, harga terjangkau. Prinsip: kontras, repetisi, keseimbangan."
])
+B("Bab 4: Budidaya — Komplit",[
"Budidaya: Memelihara makhluk hidup untuk diambil hasilnya. Contoh: lele, ayam, tanaman hidroponik, jamur tiram.",
"Tahapan: 1) Perencanaan (pilih komoditas, modal, pasar), 2) Persiapan (lahan, bibit, pakan, alat), 3) Pemeliharaan (kasih makan, siram, obat, jaga kebersihan), 4) Panen (tepat waktu), 5) Pascapanen (sortir, kemas, simpan), 6) Pemasaran.",
"Faktor Berhasil: Bibit unggul, pakan/pupuk tepat, air cukup, kebersihan kandang/lahan, pengendalian hama, catatan keuangan.",
"Hidroponik: Tanam tanpa tanah, pakai air + nutrisi. Kelebihan: hemat lahan, bersih, cepat panen. Cocok untuk kota. Contoh: selada, pakcoy, kangkung."
])
+B("Bab 5: Pemasaran & Keuangan — Komplit",[
"4P: 1) Product (kualitas, kemasan, merek), 2) Price (harga: jangan terlalu murah/mahal, hitung modal), 3) Place (dimana jual, online/offline), 4) Promotion (sosmed, diskon, testimoni, endorse).",
"Harga Jual: Harga Jual = Biaya Produksi + Keuntungan. Biaya: bahan + tenaga + listrik + kemasan + ongkir. Jangan lupa hitung tenaga sendiri!",
"Untung: Untung = Harga Jual - Biaya Total. Kalau negatif = rugi.",
"BEP: Titik impas, tidak untung tidak rugi. BEP (unit) = Biaya Tetap / (Harga - Biaya Variabel per unit). Contoh: Biaya tetap 100.000, harga 10.000, biaya variabel 6.000 = BEP = 100.000/4.000 = 25 unit. Harus jual lebih dari 25 baru untung.",
"Promosi: Foto produk bagus, video cara pakai, testimoni, giveaway, kolaborasi, live TikTok/IG, WhatsApp Business, marketplace (Shopee, Tokopedia).",
"Laporan: Catat: pemasukan, pengeluaran, untung/rugi tiap minggu. Ini yang bikin usaha bisa berkembang, bukan cuma feeling."
])},
seni:{t:"🎨 BUPENA Seni",c:"5 Bab • Komplit",w:"#d81b60",isi:
B("Bab 1: Seni Rupa — Komplit",[
"Unsur: Titik, Garis, Bidang, Bentuk, Warna, Tekstur, Ruang, Gelap-Terang.",
"Prinsip: Kesatuan, Keseimbangan (simetris/asimetris), Irama, Kontras, Gradasi, Proporsi, Keselarasan, Penekanan.",
"2D: Hanya panjang & lebar. Contoh: lukisan, gambar, poster, batik, fotografi.",
"3D: Panjang, lebar, tinggi/volume. Contoh: patung, keramik, instalasi, arsitektur. Bisa dilihat dari semua arah.",
"Aliran: Realisme (mirip asli), Naturalisme (alam), Impresionisme (kesan cahaya), Ekspresionisme (perasaan), Kubisme (geometris, Picasso), Abstrak (tidak mirip nyata), Surealisme (mimpi, Dali), Pop Art (budaya pop).",
"Teknik: Aquarel (cat air), Plakat (cat tebal), Pointilis (titik-titik), Arsir (garis), Mozaik, Kolase (tempel bahan), Cetak (sablon)."
])
+B("Bab 2: Seni Musik — Komplit",[
"Unsur: Melodi (rangkaian nada), Ritme (pola ketukan), Harmoni (paduan nada), Tempo (cepat-lambat: largo lambat, andante sedang, allegro cepat, presto sangat cepat), Dinamika (keras-lembut: piano lembut, forte keras), Timbre (warna suara).",
"Tradisional: Gamelan (Jawa-Bali), Angklung (Sunda, bambu, digoyang), Sasando (NTT), Tifa (Papua), Kolintang (Sulawesi), Sampek (Kalimantan).",
"Modern: Gitar, piano, drum, bass, keyboard, biola, saksofon.",
"Jenis: Tradisional, pop, rock, jazz, dangdut, keroncong, klasik, hip hop. Lagu wajib: Indonesia Raya, Garuda Pancasila. Lagu daerah: Ampar-Ampar Pisang (Kalsel), Bungong Jeumpa (Aceh), Yamko Rambe Yamko (Papua)."
])
+B("Bab 3: Seni Tari — Komplit",[
"Unsur: Gerak (wiraga), Iringan (wirama), Rasa (wirasa), Tata rias & busana, Panggung, Properti.",
"Jenis: Tradisional (Saman Aceh - tepuk kompak, Kecak Bali - cak cak cak, Jaipong Jabar, Piring Minang, Legong Bali, Serimpi Jawa), Kreasi Baru, Modern (breakdance, hip hop), Balet.",
"Fungsi: Hiburan, upacara/ritual, pendidikan, pergaulan, terapi.",
"Saman: Dari Aceh, 1 syair, gerakan kompak, tanpa alat musik, hanya tepuk + nyanyi. Sudah diakui UNESCO."
])
+B("Bab 4: Teater — Komplit",[
"Unsur: Naskah, Pemain/Aktor, Sutradara (yang mengatur), Penata panggung, Tata cahaya, Tata suara, Kostum, Penonton.",
"Jenis: Tradisional (Wayang, Ludruk Jatim, Ketoprak Jateng, Randai Sumbar, Lenong Betawi), Modern (drama, musikal), Pantomim (tanpa suara, hanya gerak), Monolog (1 orang).",
"Teknik Akting: Olah tubuh (gerak), Olah vokal (suara jelas, intonasi), Olah rasa (menghayati emosi), Improvisasi (spontan), Blocking (posisi di panggung).",
"Naskah: Dialog, Prolog (pembuka), Epilog (penutup), Babak, Adegan."
])
+B("Bab 5: Desain — Komplit",[
"Prinsip: Kontras (beda biar menonjol), Repetisi (pengulangan biar konsisten), Alignment (rata biar rapi), Proximity (yang berhubungan didekatkan) = CRAP. Tambah: Hierarki, White space.",
"Warna: Primer (merah, kuning, biru), Sekunder (oranye, hijau, ungu), Tersier (campuran). Hangat (merah, oranye) = semangat. Dingin (biru, hijau) = tenang. Komplementer (berlawanan) bikin kontras kuat.",
"Tipografi: Serif (ada kaki, Times New Roman, formal), Sans-serif (tanpa kaki, Arial, modern), Script (tulisan tangan), Display (hiasan). Jangan pakai lebih dari 2-3 jenis font dalam 1 desain.",
"Aplikasi: Poster, Logo, Kemasan, Feed Instagram, Banner, Brosur, Undangan, UI Aplikasi."
])},
geografi:{t:"🌍 BUPENA Geografi",c:"6 Bab • Komplit",w:"#388e3c",isi:
B("Bab 1: Flora Fauna — Komplit",[
"Garis Wallace: Antara Kalimantan/Sulawesi & Bali/Lombok. Memisahkan fauna Asiatis (barat) & Peralihan (tengah). Dinamai Alfred Russel Wallace.",
"Garis Weber: Antara Sulawesi & Maluku/Papua. Memisahkan Peralihan & Australis.",
"Asiatis: Gajah, Harimau Sumatera, Orangutan, Badak, Bekantan. Ciri: mamalia besar, mirip Asia. Wilayah: Sumatera, Jawa, Kalimantan, Bali.",
"Peralihan: Anoa, Komodo, Babirusa, Burung Maleo, Kuskus. Ciri: campuran Asia+Australia, banyak endemik. Wilayah: Sulawesi, Nusa Tenggara, Maluku.",
"Australis: Kanguru, Cendrawasih, Kasuari, Kakatua. Ciri: berkantung (marsupial), burung warna-warni. Wilayah: Papua.",
"Flora: Barat: hutan hujan tropis lebat (meranti). Tengah: campuran, banyak anggrek. Timur: hutan sagu, kayu putih, matoa.",
"Faktor Persebaran: Iklim (curah hujan), tanah, ketinggian, sejarah geologi (dulu Indonesia pernah nyambung ke Asia/Australia saat zaman es)."
])
+B("Bab 2: SDA — Komplit",[
"Dapat Diperbarui: Bisa tumbuh lagi / tidak habis. Contoh: hutan, air, tanah, hewan, tumbuhan, matahari, angin, panas bumi. Tapi kalau dipakai berlebihan, tetap bisa habis (hutan gundul, air tercemar).",
"Tidak Dapat Diperbarui: Habis kalau dipakai terus, pembentukannya jutaan tahun. Contoh: minyak, batu bara, gas, emas, timah, nikel, besi. Harus hemat & cari pengganti.",
"SDA Energi: Minyak (Riau, Kalimantan), Batu bara (Kalimantan), Gas (Natuna), Panas bumi (Jabar), Air (PLTA), Matahari (PLTS), Angin (PLTB). Indonesia kaya panas bumi karena di Ring of Fire.",
"Pengelolaan: Berkelanjutan (jangan habiskan untuk generasi sekarang saja), hemat, daur ulang, reboisasi, jaga lingkungan. Tambang harus reklamasi (tanam lagi)."
])
+B("Bab 3: Mitigasi Bencana — Komplit",[
"Mitigasi: Usaha kurangi risiko bencana. 1) Pra-bencana: edukasi, peta rawan, latih evakuasi, bangunan tahan gempa, tanam mangrove. 2) Saat: evakuasi, selamatkan diri, ikuti BPBD, jangan panik. 3) Pasca: rehabilitasi, rekonstruksi, trauma healing, bantuan.",
"Siklus: Pencegahan = Kesiapsiagaan = Tanggap Darurat = Pemulihan.",
"Peran: Pemerintah (BPBD, BMKG), sekolah (simulasi), masyarakat (siaga), keluarga (tas siaga: air, makanan, obat, dokumen, senter)."
])
+B("Bab 4: Bencana — Komplit",[
"Geologi: Gempa (tektonik: lempeng bergeser, vulkanik: gunung meletus), Tsunami (gelombang besar setelah gempa bawah laut), Letusan gunung (lava, abu, lahar), Longsor.",
"Ring of Fire: Jalur gunung berapi di Pasifik. Indonesia di tengahnya, punya 127 gunung api aktif. Makanya sering gempa & letusan, tapi tanahnya subur.",
"Hidrometeorologi: Banjir, Kekeringan, Puting beliung, Badai, Kebakaran hutan. Disebabkan cuaca + ulah manusia (hutan gundul, sampah, pemanasan global).",
"Tanda: Gempa: hewan gelisah, air sumur keruh. Tsunami: air laut surut tiba-tiba setelah gempa. Gunung: suara gemuruh, asap, hewan turun. Banjir: hujan deras lama + sungai meluap.",
"Saat Gempa: Drop (jongkok), Cover (lindungi kepala di bawah meja), Hold On (pegang). Jangan pakai lift, jauhi kaca & bangunan. Di pantai setelah gempa kuat, lari ke tempat tinggi (tsunami)."
])
+B("Bab 5: Peta & Penginderaan — Komplit",[
"Peta: Gambaran permukaan bumi di bidang datar, diperkecil dengan skala. Wajib: Judul, Skala, Legenda, Orientasi (mata angin, Utara), Garis tepi, Sumber, Tahun, Inset.",
"Skala: Angka (1:100.000 artinya 1 cm di peta = 1 km di dunia). Garis (batang). Verbal (1 cm = 1 km). Makin besar skala, makin detail.",
"Jenis: Umum (dunia, jalan), Tematik (curah hujan, tambang, kepadatan penduduk).",
"Proyeksi: Cara pindahkan bumi bulat ke datar, pasti ada distorsi. Silinder (Mercator, pelayaran), Kerucut (lintang tengah), Azimut (kutub).",
"Penginderaan Jauh: Ambil data dari jauh (satelit, pesawat, drone) tanpa sentuh langsung. Hasil: foto udara, citra satelit. Manfaat: pantau banjir, hutan, kota. Contoh: Google Maps, citra BMKG.",
"SIG: Sistem Informasi Geografis: komputer untuk simpan, olah, analisis data peta. Layer: jalan, sungai, penduduk, dll bisa ditumpuk."
])
+B("Bab 6: Penduduk & Mobilitas — Komplit",[
"Penduduk: Jumlah, persebaran, komposisi (umur, jenis kelamin, pendidikan, pekerjaan). Indonesia penduduk ke-4 terbesar dunia, paling padat di Jawa (60 persen penduduk di Jawa).",
"Piramida: Muda (melebar bawah, banyak anak, negara berkembang), Stasioner (hampir sama), Tua (melebar atas, banyak lansia, negara maju seperti Jepang).",
"Urbanisasi: Desa = kota. Sebab: kota ada kerja, sekolah, hiburan (pull), desa susah kerja (push). Dampak: kota padat, macet, kumuh, tapi ekonomi maju.",
"Transmigrasi: Perpindahan resmi dari padat (Jawa) ke jarang (Kalimantan, Sumatera, Papua) dibantu pemerintah. Tujuan: pemerataan, buka lahan.",
"Migrasi: Imigrasi (masuk), Emigrasi (keluar), Remigrasi (balik). Sirkuler (pulang-pergi), Komuter (tiap hari, Bekasi-Jakarta).",
"Masalah: Pengangguran, kemiskinan, kepadatan, sampah, banjir. Solusi: pemerataan pembangunan, lapangan kerja di desa, KB, pendidikan."
])},
sosiologi:{t:"👥 BUPENA Sosiologi",c:"6 Bab • Komplit",w:"#6a1b9a",isi:
B("Bab 1: Kelompok Sosial — Komplit",[
"Primer: Akrab, tatap muka, lama, emosional, bukan materi. Contoh: keluarga, sahabat dekat. Cooley.",
"Sekunder: Formal, tidak akrab, tujuan tertentu. Contoh: sekolah, perusahaan, partai.",
"In-Group & Out-Group: In-group = kelompok kita (kami), Out-group = kelompok luar (mereka). Bisa timbul fanatisme & prasangka kalau berlebihan.",
"Kelompok Acuan: Jadi patokan / panutan. Contoh: idol, influencer.",
"Kerumunan: Kumpulan orang sementara, tidak terstruktur. Contoh: penonton konser, orang di pasar."
])
+B("Bab 2: Interaksi Sosial — Komplit",[
"Syarat: 1) Kontak sosial (bertemu langsung / lewat media), 2) Komunikasi (ada pesan yang dipahami). Tanpa keduanya, belum interaksi.",
"Asosiatif: Kerja sama (gotong royong), Akomodasi (menyesuaikan, mengalah), Asimilasi (2 budaya jadi 1 baru), Akulturasi (budaya baru diterima tapi lama tetap ada, Islam + wayang).",
"Disosiatif: Persaingan (lomba sehat), Kontravensi (tidak suka diam-diam, gosip), Konflik (perang, tawuran).",
"Faktor: Imitasi (meniru), Sugesti, Identifikasi (ingin jadi seperti idol), Simpati, Empati, Motivasi."
])
+B("Bab 3: Konflik & Penyelesaian — Komplit",[
"Konflik: Pertentangan karena beda kepentingan, nilai, pendapat, sumber daya. Tidak selalu buruk, bisa bikin perubahan positif kalau diselesaikan baik.",
"Mediasi: Pihak ketiga NETRAL bantu damai, tapi tidak memutuskan. Contoh: guru BK mediasi 2 siswa.",
"Konsiliasi: Pihak ketiga mempertemukan & memberi saran, keputusan tetap di pihak yang konflik.",
"Arbitrase: Pihak ketiga (arbiter) yang DIPILIH kedua pihak, keputusannya MENGIKAT. Contoh: sengketa bisnis.",
"Ajudikasi: Lewat pengadilan, hakim memutuskan, mengikat & ada sanksi. Contoh: kasus pidana.",
"Kompromi: Kedua pihak sama-sama mengalah sedikit, ketemu di tengah. Toleransi: membiarkan perbedaan. Koersi: paksaan (cara terakhir).",
"TRIK: Mediasi=dibantu damai, tidak memutus. Arbitrase=memutus, mengikat, bukan pengadilan. Ajudikasi=pengadilan."
])
+B("Bab 4: Stratifikasi & Mobilitas — Komplit",[
"Stratifikasi: Lapisan: atas, menengah, bawah. Berdasarkan: kekayaan, kekuasaan, kehormatan/pendidikan, keturunan.",
"Sifat: Terbuka (bisa pindah kelas, Indonesia, Amerika), Tertutup (tidak bisa pindah, kasta dulu), Campuran.",
"Vertikal: Pindah kelas: naik (karyawan jadi manajer) atau turun (kaya jadi miskin karena bangkrut).",
"Horizontal: Pindah tapi kelas sama. Contoh: pindah kerja gaji sama, pindah guru Jakarta ke Bandung.",
"Antargenerasi: Anak beda kelas dengan orang tua. Contoh: orang tua petani, anak jadi dokter.",
"Saluran: Pendidikan, Pekerjaan, Perkawinan, Organisasi, Kekayaan, Tentara/Politik. Pendidikan adalah saluran paling adil."
])
+B("Bab 5: Lembaga Sosial — Komplit",[
"Keluarga: Reproduksi, sosialisasi, ekonomi, perlindungan, pendidikan, kasih sayang. Inti (ayah-ibu-anak), besar (kakek-nenek-paman).",
"Pendidikan: Ajari ilmu, keterampilan, nilai. Formal: sekolah. Nonformal: kursus. Informal: keluarga.",
"Agama: Ajari iman, moral, pedoman hidup. Contoh: masjid, gereja, pura, vihara.",
"Ekonomi: Produksi, distribusi, konsumsi. Contoh: pasar, bank, koperasi, e-commerce.",
"Politik: Atur kekuasaan, buat aturan, jaga ketertiban. Contoh: pemerintah, DPR, partai, pemilu.",
"Hukum: Tegakkan hukum, keadilan. Contoh: polisi, jaksa, pengadilan, KPK."
])
+B("Bab 6: Penyimpangan — Komplit",[
"Penyimpangan: Perilaku melanggar norma/nilai. Tidak selalu jahat: positif (terlalu rajin) juga ada. Negatif: mencuri, tawuran, narkoba.",
"Penyebab: Sosialisasi tidak sempurna, tekanan teman, anomie (bingung karena norma tidak jelas), label (dicap nakal terus jadi nakal beneran), ekonomi, lingkungan.",
"Jenis: Primer (sekali-sekali, bolos 1x), Sekunder (berulang, jadi kebiasaan, dicap penyimpang), Individu, Kelompok (geng).",
"Pengendalian: Preventif (mencegah sebelum terjadi): pendidikan, nasihat, penyuluhan, patroli. Represif (setelah terjadi): teguran, hukuman, denda, penjara, skorsing.",
"Cara: Formal (hukum, polisi, sekolah), Informal (teguran orang tua, dikucilkan), Persuasif (ajakan baik), Koersif (paksaan)."
])},
informatika:{t:"💻 BUPENA Informatika",c:"6 Bab • Komplit",w:"#0288d1",isi:
B("Bab 1: Berpikir Komputasional — Komplit",[
"Dekomposisi: Pecah masalah besar jadi kecil. Contoh: buat aplikasi kasir = pecah jadi login, input barang, hitung total, cetak struk.",
"Pola: Cari kesamaan. Contoh: 1,3,5,7 = polanya +2.",
"Abstraksi: Ambil yang penting saja. Contoh: peta hanya tunjukkan jalan, bukan semua pohon.",
"Algoritma: Langkah urut untuk selesaikan masalah. Harus: jelas, berurutan, ada awal & akhir. Contoh: resep masak."
])
+B("Bab 2: Sistem Komputer — Komplit",[
"Hardware: Fisik. Input: keyboard, mouse, scanner. Proses: CPU (otak), RAM, Motherboard. Output: monitor, printer, speaker. Storage: HDD, SSD, flashdisk, cloud. CPU=otak, RAM=meja kerja (sementara), ROM=permanen, Storage=lemari.",
"Software: Program. Sistem Operasi (Windows, Android, iOS, Linux). Aplikasi (Word, Canva). Bahasa pemrograman (Python, Java).",
"Brainware: Pengguna: programmer, admin, user.",
"Satuan: Bit (0/1), Byte (8 bit), KB, MB, GB, TB. Kecepatan CPU: Hz (GHz).",
"Jaringan: LAN (gedung), MAN (kota), WAN (dunia, internet). Perangkat: router, switch, modem."
])
+B("Bab 3: Jaringan & Internet — Komplit",[
"Internet: Jaringan global yang hubungkan komputer di dunia. Berasal dari ARPANET (1969).",
"Protokol: HTTP/HTTPS (web, HTTPS lebih aman ada gembok), TCP/IP (kirim data), DNS (ubah nama jadi IP), FTP (kirim file), SMTP (email).",
"IP Address: Alamat komputer. IPv4: 192.168.1.1. IPv6: lebih panjang.",
"Domain: .com (komersial), .id (Indonesia), .go.id (pemerintah), .ac.id (akademi), .sch.id (sekolah), .org (organisasi).",
"Keamanan: Jangan bagi password, pakai 2FA, jangan klik link sembarangan (phishing), cek HTTPS, update aplikasi, backup data.",
"Dampak: Positif: belajar cepat, komunikasi mudah, bisnis online. Negatif: hoaks, cyberbullying, kecanduan, privasi bocor. Saring sebelum sharing."
])
+B("Bab 4: Algoritma & Pemrograman — Komplit",[
"Struktur: 1) Sequence (urutan). 2) Selection (pilihan): IF-ELSE. Contoh: IF nilai lebih besar sama dengan 75 THEN lulus ELSE remedial. 3) Repetition: FOR, WHILE.",
"Flowchart: Oval (mulai/selesai), Persegi panjang (proses), Belah ketupat (keputusan IF), Jajar genjang (input/output), Panah (alur).",
"Bahasa: Python (mudah, AI, web), Java (Android), JavaScript (web interaktif), C++ (game, cepat), Scratch (blok).",
"Variabel & Tipe: Variabel=wadah. Integer (bulat), Float (desimal), String (teks), Boolean (True/False).",
"Debugging: Cari & perbaiki error. Syntax (salah tulis), Logic (hasil salah), Runtime (crash saat jalan)."
])
+B("Bab 5: Data & Informasi — Komplit",[
"Data: Fakta mentah, belum diolah. Contoh: 7,8,9. Informasi: data yang sudah diolah jadi bermakna. Contoh: rata-rata 8,5.",
"Basis Data: Kumpulan data terstruktur. Tabel, baris (record), kolom (field). Contoh: tabel siswa: NIS, Nama, Kelas. DBMS: MySQL, PostgreSQL.",
"Big Data: Data sangat besar, cepat, beragam (teks, foto, video). Contoh: TikTok, Gojek. Manfaat: prediksi tren.",
"Visualisasi: Bar chart (bandingkan), Line chart (tren), Pie chart (persentase), Scatter (hubungan).",
"Privasi: Nama, alamat, NIK, password, foto. Jangan sebar sembarangan. UU ITE & UU PDP melindungi data pribadi."
])
+B("Bab 6: Etika Digital — Komplit",[
"Positif: Belajar mudah, kerja remote, UMKM jualan online, telemedicine.",
"Negatif: Hoaks, ujaran kebencian, cyberbullying, kecanduan, privasi bocor, penipuan, plagiarisme.",
"Etika: 1) Jangan plagiat (cantumkan sumber), 2) Jangan sebar hoaks (cek dulu), 3) Hargai karya (hak cipta), 4) Jaga privasi orang, 5) Komentar sopan, 6) Jangan hack.",
"Hak Cipta: Lagu, film, buku, software dilindungi. Tidak boleh bajak/reupload tanpa izin. Pakai yang legal / Creative Commons.",
"Jejak Digital: Semua yang kita posting/klik terekam & sulit dihapus. HRD/kampus bisa cek sosmed kamu. Posting yang baik-baik saja."
])},
rumusfisika:{t:"📐 Rumus Fisika",c:"Rumus Kilat",w:"#7c4dff",isi:
B("Rumus Kilat Fisika — Komplit",[
"GLB: s = v x t. v = s/t",
"GLBB: v = v0 + a.t. s = v0.t + 1/2 a.t kuadrat. v kuadrat = v0 kuadrat + 2.a.s",
"Gaya: F = m x a. W = m x g",
"Usaha: W = F x s x cos sudut",
"EK: 1/2 m v kuadrat",
"EP: m g h. EM = EK + EP",
"Daya: P = W/t = F x v",
"Momentum: p = m x v. I = F x delta t = delta p",
"Tekanan: P = F/A. Ph = rho x g x h",
"Archimedes: Fa = rho x g x Vcelup",
"Debit: Q = V/t = A x v",
"Melingkar: v = omega r. a = v kuadrat/r. F = m v kuadrat/r"
])},
rumusmatematika:{t:"🧮 Rumus Matematika",c:"Rumus Kilat",w:"#0d47a1",isi:
B("Rumus Kilat Matematika — Komplit",[
"Lingkaran: (x-a) kuadrat+(y-b) kuadrat=r kuadrat. x kuadrat+y kuadrat=r kuadrat. x kuadrat+y kuadrat+Ax+By+C=0",
"Peluang: P(A)=n(A)/n(S). P(A aksen)=1-P(A). P(A gabung B)=P(A)+P(B)-P(A irisan B)",
"Mean: Jumlah x/n. Median = nilai tengah. Modus = paling sering",
"Determinan 2x2: det = a.d - b.c",
"Invers 2x2: A invers = 1/det x [[d,-b],[-c,a]]",
"Sisa: Sisa = P(k) jika dibagi (x-k)",
"Fungsi: (f o g)(x) = f(g(x))",
"Kuartil: Q1 25 persen, Q2 50 persen, Q3 75 persen"
])},
rumuskimia:{t:"⚗️ Rumus Kimia",c:"Rumus Kilat",w:"#ec407a",isi:
B("Rumus Kilat Kimia — Komplit",[
"Mol: massa/Mr. Partikel = mol x 6,02 x 10 pangkat 23",
"Volume STP: mol x 22,4 L. RTP = mol x 24,4 L",
"Molaritas: mol/Volume(L). Pengenceran: M1V1 = M2V2",
"pH: -log[H+]. pH+pOH=14",
"Delta H: Jumlah produk - Jumlah reaktan. Delta H = Jumlah energi putus - Jumlah energi bentuk",
"Termokimia: Eksoterm Delta H (-) lepas panas, Endoterm Delta H (+) serap panas",
"Laju: Naik 10C = laju 2x lipat"
])}
};
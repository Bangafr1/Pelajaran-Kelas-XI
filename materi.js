var B=function(t,ps){
var s="<div class=box><h4>"+t+"</h4>";
ps.forEach(function(p){s+="<p>"+p+"</p>";});
return s+"</div>";
};
var DATA={
ekonomi:{t:"📊 BUPENA Ekonomi",c:"6 Bab • Komplit",w:"#ff9800",isi:
B("Bab 1: Badan Usaha — Komplit",[
"Pengertian: Kesatuan yuridis & ekonomis cari untung dengan produksi barang/jasa.",
"BUMN: Milik negara, modal APBN. Tujuan: untung + pelayanan publik. Contoh: PLN, Pertamina, Telkom, Garuda, Mandiri, BRI.",
"BUMS: Milik swasta. Tujuan utama cari untung. Contoh: Djarum, Indofood, Astra, Gojek.",
"BUMD: Milik pemda. Contoh: Bank BJB, Bank Jatim, PDAM. Tujuan: PAD + pelayanan daerah.",
"Koperasi: Milik anggota, asas kekeluargaan, UU 25/1992. Prinsip: sukarela, 1 anggota 1 suara, SHU dibagi sesuai jasa. Jenis: Simpan Pinjam, Konsumsi, Produksi, Jasa.",
"PT: Modal dibagi saham. Tanggung jawab terbatas sebesar saham. Dipimpin direksi + komisaris.",
"CV: Sekutu Aktif (urus + tanggung jawab tidak terbatas) + Sekutu Pasif (hanya modal, tanggung jawab terbatas).",
"Firma: Semua sekutu aktif, semua tanggung jawab tidak terbatas termasuk harta pribadi.",
"TRIK: BUMN=Negara, BUMS=Swasta, BUMD=Daerah. Soal SHU = Koperasi. Soal saham = PT."
])
+B("Bab 2: Pendapatan Nasional — Komplit",[
"Pengertian: Total nilai barang & jasa AKHIR negara dalam 1 tahun. Bukan total semua transaksi, biar ga double hitung.",
"Manfaat: 1) Ukur kemakmuran, 2) Bandingkan antar negara, 3) Dasar bikin APBN, 4) Lihat struktur ekonomi.",
"GDP: Nilai barang/jasa DI DALAM negeri, siapapun yang buat. Pabrik Toyota di Indonesia masuk GDP Indonesia walau pemiliknya Jepang.",
"GNP: Nilai barang/jasa oleh WARGA NEGARA, dimanapun berada. TKI di Arab masuk GNP Indonesia.",
"RUMUS: GNP = GDP - Pendapatan Neto Luar Negeri. NNP = GNP - Penyusutan. NNI = NNP - Pajak Tidak Langsung + Subsidi.",
"PI & DI: PI = NNI - (Laba ditahan + Iuran Jamsos + Pajak Perusahaan) + Transfer. DI = PI - Pajak Langsung.",
"Per Kapita: Pendapatan Nasional / Jumlah Penduduk. Contoh: 10 Triliun / 200 juta = 50.000.",
"Metode: 1) Produksi, 2) Pendapatan (upah+sewa+bunga+laba), 3) Pengeluaran (C+I+G+X-M).",
"Contoh Soal: GDP 500, WNA di dalam 50, WNI di luar 30 = GNP = 500-(50-30)=480."
])
+B("Bab 3: Pertumbuhan & Pembangunan — Komplit",[
"Pertumbuhan: Kenaikan produksi / GDP riil. Fokus: KUANTITAS.",
"Pembangunan: Pertumbuhan + kualitas hidup: pendidikan, kesehatan, kemiskinan turun, pemerataan. Fokus: KUALITAS + KUANTITAS.",
"Faktor: SDA, SDM terampil, modal, teknologi, kewirausahaan, stabilitas politik.",
"Negara Maju: Per kapita tinggi (lebih dari 13.000), pengangguran rendah, teknologi maju, harapan hidup tinggi, industri dominan.",
"Negara Berkembang: Per kapita rendah-menengah, pengangguran tinggi, masih bergantung pertanian. Indonesia masih berkembang.",
"Teori: Adam Smith (SDA+SDM+modal), Harrod-Domar (investasi & tabungan), Schumpeter (inovasi), Rostow (5 tahap: tradisional - lepas landas - kedewasaan - konsumsi massal).",
"Dampak: Positif: lapangan kerja nambah. Negatif: kesenjangan kaya-miskin, lingkungan rusak.",
"TRIK: Kualitas hidup naik = Pembangunan. GDP naik 5 persen = Pertumbuhan."
])
+B("Bab 4: Ketenagakerjaan — Komplit",[
"Tenaga Kerja: Penduduk 15-64 tahun siap bekerja.",
"Angkatan Kerja: Yang BEKERJA + yang SEDANG CARI KERJA. Bukan angkatan: pelajar, ibu rumah tangga yang ga cari kerja, pensiunan.",
"Pengangguran Terbuka: Tidak bekerja DAN aktif cari kerja. Ini yang dihitung BPS.",
"Terselubung: Bekerja tapi tidak produktif. Contoh: 10 orang di sawah padahal cukup 5 orang.",
"Struktural: Skill tidak sesuai lowongan. Solusi: pelatihan / vokasi.",
"Musiman: Karena musim. Contoh: petani saat paceklik.",
"Friksional: Baru lulus / baru resign, lagi cari yang lebih cocok. Wajar & sementara.",
"Siklikal: Karena resesi, banyak PHK. Contoh: saat Covid.",
"Teknologi: Mesin/robot gantikan manusia. Contoh: kasir diganti self-checkout.",
"Cara Atasi: Pendidikan & BLK, wirausaha / UMKM, investasi padat karya, transmigrasi, info lowongan merata.",
"Rumus TPT: TPT = (Pengangguran / Angkatan Kerja) x 100 persen."
])
+B("Bab 5: Inflasi — Komplit",[
"Pengertian: Kenaikan harga barang/jasa secara UMUM & TERUS MENERUS. Diukur pakai IHK.",
"Ringan: Kurang dari 10 persen/tahun, masih aman. Sedang: 10-30 persen. Berat: 30-100 persen. Hiper: Lebih dari 100 persen. Contoh: Zimbabwe.",
"Demand Pull: Permintaan lebih besar dari penawaran. Contoh: Lebaran, semua beli baju + makanan, stok habis, harga naik.",
"Cost Push: Biaya produksi naik. Contoh: BBM naik = ongkos kirim naik = harga barang naik.",
"Inflasi Impor: Harga barang impor naik karena rupiah melemah / harga dunia naik.",
"Dampak: Positif (ringan): produsen untung. Negatif: daya beli turun, tabungan tergerus, miskin makin miskin.",
"Atasi: Moneter: BI naikin suku bunga, jual SBI, naikin GWM. Fiskal: naikin pajak, kurangi belanja. Riil: tambah produksi, operasi pasar.",
"Contoh: Dulu seblak 5rb, sekarang 10rb, gaji tetap = daya beli turun 50 persen."
])
+B("Bab 6: Moneter & Fiskal — Komplit",[
"Moneter: Kebijakan Bank Indonesia untuk atur jumlah uang beredar. Tujuan: jaga inflasi & stabilkan rupiah.",
"Instrumen: 1) Operasi Pasar Terbuka (jual/beli SBI), 2) Fasilitas Diskonto, 3) GWM, 4) Himbauan Moral, 5) BI Rate.",
"Kontraktif: Saat inflasi: Naikin suku bunga, Jual SBI, Naikin GWM = uang berkurang, harga turun.",
"Ekspansif: Saat pengangguran: Turunin suku bunga, Beli SBI, Turunin GWM = uang nambah.",
"Fiskal: Kebijakan PEMERINTAH lewat APBN: pajak & belanja negara.",
"Instrumen Fiskal: Pajak (PPh, PPN, PBB), Belanja Negara, Subsidi, Utang Negara.",
"Fiskal Kontraktif / Ekspansif: Kontraktif saat inflasi: Naikin pajak, Kurangi belanja. Ekspansif saat pengangguran: Turunin pajak, Naikin belanja.",
"APBN: Anggaran Pendapatan & Belanja Negara. Sumber: Pajak 80 persen+, PNBP, Hibah. Defisit: Belanja lebih besar dari Pendapatan = utang.",
"TRIK: Moneter = BI. Fiskal = Pemerintah. Kontraktif = Kencangkan (inflasi). Ekspansif = Longgarkan (pengangguran)."
])},
fisika:{t:"⚛️ BUPENA Fisika",c:"6 Bab • Komplit",w:"#009688",isi:
B("Bab 1: Gerak Lurus — Komplit",[
"Jarak: Panjang total lintasan. Skalar. Contoh: lari keliling lapangan 400m = jarak 400m.",
"Perpindahan: Awal ke akhir + arah. Vektor. Lari keliling balik ke awal = perpindahan 0 walau jarak 400m.",
"Kelajuan / Kecepatan: Kelajuan = Jarak/waktu. Kecepatan = Perpindahan/waktu (ada arah). Percepatan = Perubahan kecepatan/waktu.",
"GLB: Kecepatan TETAP, a=0. s = v x t. Contoh: mobil di tol 60 km/jam stabil.",
"GLBB: Percepatan TETAP. v = v0 + a.t. s = v0.t + 1/2 a.t kuadrat. v kuadrat = v0 kuadrat + 2.a.s.",
"Jatuh Bebas: v0=0, a=g=10. v=g.t, h=1/2 g.t kuadrat, v kuadrat=2.g.h.",
"Vertikal Ke Atas: v0 ke atas, a=-g. Di titik tertinggi v=0. Waktu naik=v0/g. Tinggi maks=v0 kuadrat/2g.",
"Contoh: v0=0, a=2, t=5 = v=10 m/s, s=25 m. Wajib hafal 3 rumus GLBB!"
])
+B("Bab 2: Parabola & Melingkar — Komplit",[
"Parabola: Gabungan GLB (sumbu X) + GLBB (sumbu Y, gravitasi). Contoh: tendangan bola, lompat jauh.",
"Sumbu X: GLB, vx=v0.cos sudut, TETAP. Jarak X=vx x t.",
"Sumbu Y: GLBB, vy=v0.sin sudut - g.t. Di titik tertinggi vy=0.",
"Titik Tertinggi: t naik=v0.sin sudut/g. H maks=(v0 kuadrat sin kuadrat sudut)/2g.",
"Jarak Terjauh: X maks=(v0 kuadrat sin 2 sudut)/g. Terjauh saat sudut 45 derajat. Sudut 30 dan 60 jaraknya sama!",
"Melingkar: Kelajuan TETAP, kecepatan BERUBAH (arah berubah). Contoh: kipas, jarum jam.",
"Periode & Frekuensi: T=waktu 1 putaran. f=jumlah putaran/detik. f=1/T.",
"Rumus: omega=2 pi f=2 pi /T=v/r. v=omega x r. a=v kuadrat/r=omega kuadrat r. F=m v kuadrat/r.",
"TRIK: r digedein 2x, v tetap = a jadi setengah. v digedein 2x = a jadi 4x!"
])
+B("Bab 3: Hukum Newton — Komplit",[
"Gaya: Tarikan/dorongan yang ubah gerak. Satuan Newton (N). Alat: dinamometer.",
"Gaya Berat: W=m x g, arah ke bawah. Gaya Normal: dari permukaan, tegak lurus. Di lantai datar diam, N=W.",
"Gaya Gesek: f=mu x N, melawan gerak. Statis (diam) lebih besar dari Kinetis (bergerak).",
"Hukum I: Jumlah F=0 = diam tetap diam, bergerak tetap GLB. Contoh: penumpang tersentak ke belakang saat bus tiba-tiba jalan.",
"Hukum II: Jumlah F=m x a. Contoh: dorong mobil mogok sendirian berat, bareng-bareng enteng.",
"Hukum III: F aksi = -F reaksi, beda benda. Contoh: roket sembur gas ke bawah, roket ke atas.",
"Aplikasi: Sabuk pengaman & airbag (Hukum I), Roket (Hukum III), Tarik tambang (Hukum II).",
"Contoh: m=2 kg, F=10 N = a=5 m/s kuadrat. Massa 2x = percepatan setengah."
])
+B("Bab 4: Usaha, Energi & Daya — Komplit",[
"Usaha: Gaya yang menyebabkan perpindahan. Kalau benda ga pindah = W=0. Dorong tembok tapi ga geser = W=0 walau capek!",
"Rumus: W=F x s x cos sudut. Sudut 0 = W=F x s. Sudut 90 = W=0. Bawa tas jalan datar = usaha gaya angkat=0.",
"Energi: Kemampuan untuk usaha. Satuan Joule. Bentuk: kinetik, potensial, panas, listrik, kimia.",
"EK: EK=1/2 m v kuadrat. Kecepatan naik 2x = EK naik 4x! Mobil 100 km/jam remnya lebih jauh dari 50 km/jam.",
"EP: EP=m g h. Makin tinggi, EP makin gede. Contoh: air bendungan, buah di pohon.",
"EM: EM=EK+EP. Tanpa gesekan, EM TETAP. Ayunan: di atas EP gede EK kecil, di bawah sebaliknya.",
"Daya: P=W/t=F x v. Satuan Watt. 1 HP=746 Watt.",
"Efisiensi: (Energi keluar / Energi masuk) x 100 persen. Ga ada mesin 100 persen karena ada panas terbuang.",
"Hubungan: W=perubahan EK = EK akhir - EK awal."
])
+B("Bab 5: Momentum & Impuls — Komplit",[
"Momentum: p=m x v. Vektor. Makin gede massa & kecepatan, makin susah diberhentikan.",
"Impuls: I=F x delta t = delta p. Gaya besar sebentar = gaya kecil lama, efeknya bisa sama.",
"Kekekalan: Tanpa gaya luar, momentum total sebelum = sesudah. p1+p2 = p1 aksen+p2 aksen.",
"Lenting Sempurna (e=1): Momentum kekal + EK kekal. Contoh ideal: bola bilyar.",
"Lenting Sebagian (0<e<1): Momentum kekal, EK berkurang (jadi panas/bunyi). Bola basket dipantulkan, pantulannya makin pendek.",
"Tidak Lenting (e=0): Setelah tumbukan nempel jadi 1, bergerak bareng. Contoh: peluru nempel di balok. m1v1+m2v2=(m1+m2)v aksen.",
"Aplikasi: Airbag & helm: perlama delta t = F kecil = cedera berkurang. Roket: sembur gas ke bawah, roket ke atas.",
"Contoh: Bola 0,5 kg, v=4 = p=2. Gaya 10 N selama 0,2 detik = I=2 Ns."
])
+B("Bab 6: Fluida — Komplit",[
"Fluida: Zat yang bisa mengalir: cair & gas.",
"Tekanan: P=F/A. Satuan Pascal (Pa). Makin kecil luas, makin gede tekanan. Pisau tajam gampang motong.",
"Hidrostatis: Ph=rho x g x h. Rho air=1000. Makin dalam, tekanan makin gede. Telinga sakit saat nyelam dalam.",
"Atmosfer: Kurang lebih 1 atm = 76 cmHg = 101.325 Pa. Makin tinggi, tekanan makin kecil. Di gunung, air mendidih kurang dari 100C.",
"Pascal: Tekanan ke fluida tertutup diteruskan SAMA BESAR. F1/A1=F2/A2. Dongkrak hidrolik: gaya kecil bisa angkat mobil!",
"Archimedes: Fa=rho x g x Vcelup. Kapal besi bisa ngapung karena volumenya gede. Balon udara.",
"Tenggelam/Melayang/Mengapung: Tenggelam: rho benda lebih besar dari rho fluida. Melayang: sama. Mengapung: lebih kecil.",
"Debit: Q=V/t=A x v. Satuan m3/s.",
"Bernoulli: Makin cepat fluida, makin kecil tekanannya. Sayap pesawat: udara atas lebih cepat = tekanan kecil = terangkat.",
"TRIK: Dongkrak = Pascal. Kapal = Archimedes. Kedalaman = Ph=rho g h."
])},
kimia:{t:"🧪 BUPENA Kimia",c:"8 Bab • Komplit",w:"#ff5722",isi:
B("Bab 1: Struktur Atom — Komplit",[
"Dalton: Atom seperti bola pejal tidak bisa dibagi. Kelemahan: ternyata ada elektron, proton, neutron.",
"Thomson: Roti kismis: bola positif + elektron tersebar. Temukan elektron lewat tabung sinar katoda.",
"Rutherford: Inti kecil positif, elektron mengorbit jauh. Percobaan hamburan alfa ke emas: sebagian besar tembus, sedikit mental = atom sebagian besar ruang kosong.",
"Bohr: Elektron di kulit tertentu, energinya tetap. Cocok untuk hidrogen, gagal untuk atom besar.",
"Kuantum: Elektron tidak bisa dipastikan posisinya, hanya kemungkinan (orbital). s (bola), p (balon 8), d, f.",
"Partikel: Proton +1, massa 1, di inti. Neutron 0, massa 1, di inti. Elektron -1, massa hampir 0, di kulit. Atom netral: proton=elektron.",
"Nomor Atom & Massa: Z=proton. A=proton+neutron. Contoh: C-12: proton 6, neutron 6.",
"Isotop / Isobar / Isoton: Isotop: Proton SAMA, massa BEDA (C-12 & C-14). Isobar: Massa SAMA, atom BEDA (Ar-40 & Ca-40). Isoton: Neutron SAMA (C-13 & N-14).",
"TRIK: Isotop=p sama, Isobar=A sama, Isoton=n sama."
])
+B("Bab 2: Sistem Periodik — Komplit",[
"Golongan: Kolom vertikal (1-18). Segolongan: valensi SAMA = sifat mirip. IA (alkali): Li, Na, K - valensi 1, sangat reaktif, lunak, disimpan di minyak.",
"Periode: Baris horizontal (1-7). Seperiode: jumlah kulit SAMA. Periode 3: Na, Mg, Al, Si, P, S, Cl, Ar - semua 3 kulit.",
"Logam: Kiri + tengah bawah. Mengkilap, penghantar panas/listrik, mudah ditempa, lepas elektron (jadi +).",
"Nonlogam: Kanan atas. Tidak mengkilap, isolator, tangkap elektron (jadi -).",
"Gas Mulia: He, Ne, Ar, Kr, Xe, Rn. Kulit penuh (8, kecuali He 2) = sangat stabil, susah bereaksi.",
"Halogen: F, Cl, Br, I. Valensi 7, sangat reaktif, suka tangkap 1 elektron. Cl untuk kaporit, F untuk pasta gigi.",
"Jari-jari: Kiri ke Kanan MENGECIL. Atas ke Bawah MEMBESAR. Terbesar: Fr, Terkecil: He.",
"Energi Ionisasi: Energi untuk lepas elektron. Kiri ke Kanan NAIK. Atas ke Bawah TURUN. Terbesar: He, Terkecil: Cs.",
"Keelektronegatifan: Kemampuan tarik elektron. Kiri ke Kanan NAIK. Atas ke Bawah TURUN. Terbesar: Fluor (4,0).",
"TRIK: Paling reaktif logam = kiri bawah (Cs). Paling reaktif nonlogam = kanan atas (F)."
])
+B("Bab 3: Ikatan Kimia — Komplit",[
"Ion: Serah terima elektron. Logam (+) + Nonlogam (-) = tarik-menarik. Contoh: NaCl, MgO. Ciri: titik leleh tinggi, keras, lelehan/larutan hantar listrik.",
"Kovalen: Berbagi elektron. Nonlogam + Nonlogam. Contoh: H2O, CO2, CH4. Ciri: titik leleh rendah, tidak hantar listrik.",
"Tunggal / Rangkap: Tunggal: 1 pasang (H-H). Rangkap 2: 2 pasang (O=O). Rangkap 3: 3 pasang (N3). Makin banyak rangkap, makin kuat & pendek.",
"Koordinasi: 1 atom sumbang 2 elektron. Contoh: NH4+, H3O+.",
"Logam: Elektron jadi lautan elektron bebas. Makanya logam hantar listrik & bisa ditempa.",
"Hidrogen: H yang terikat F/O/N tertarik ke F/O/N molekul lain. Bikin air titik didih tinggi, es mengapung, DNA nempel. Contoh: H2O, HF.",
"Bentuk Molekul: 2 pasang: linear (CO2). 3: trigonal planar (BF3). 4: tetrahedral (CH4). 3 ikatan+1 bebas: piramida (NH3). 2+2 bebas: bengkok (H2O).",
"Polar: Polar: ada kutub +/-, contoh H2O (bengkok). Nonpolar: simetris, contoh CO2, CH4. Like dissolves like: minyak (nonpolar) ga larut di air (polar).",
"TRIK: Logam+Nonlogam=Ion. Nonlogam+Nonlogam=Kovalen. Logam+Logam=Logam."
])
+B("Bab 4: Elektrolit — Komplit",[
"Elektrolit: Larutan yang hantar listrik karena ada ion bebas. Ciri: lampu menyala, ada gelembung.",
"Kuat: Terionisasi SEMPURNA (100 persen). Lampu terang. Contoh: HCl, H2SO4, NaOH, NaCl, KCl.",
"Lemah: Terionisasi SEBAGIAN. Lampu redup. Contoh: CH3COOH (cuka), NH4OH, H2CO3.",
"Non: Tidak terionisasi, ga ada ion. Lampu mati. Contoh: gula, urea, alkohol, glukosa.",
"Derajat Ionisasi: alfa = yang terionisasi / awal. Kuat alfa=1. Lemah 0<alfa<1. Non alfa=0.",
"Aplikasi: Aki pakai H2SO4. Infus pakai NaCl. Tubuh butuh Na+, K+, Ca2+ untuk saraf & otot.",
"TRIK: Terang=Kuat. Redup=Lemah. Mati=Non. Gula & urea selalu Non. HCl & NaCl selalu Kuat. Cuka selalu Lemah."
])
+B("Bab 5: Redoks — Komplit",[
"Biloks: Aturan: Unsur bebas=0. O=-2 (kecuali peroksida -1). H=+1 (kecuali hidrida -1). IA=+1, IIA=+2, Al=+3. Jumlah biloks senyawa netral=0, ion=muatannya.",
"Oksidasi: Naik biloks, lepas elektron. Contoh: Fe = Fe2+ + 2e- (0 ke +2).",
"Reduksi: Turun biloks, tangkap elektron. Contoh: Cu2+ + 2e- = Cu (+2 ke 0).",
"Oksidator: Menyebabkan oksidasi, dirinya TEREDUKSI. Contoh: KMnO4, K2Cr2O7, O2. Biloksnya turun.",
"Reduktor: Menyebabkan reduksi, dirinya TEROKSIDASI. Contoh: C, H2, CO, Fe. Biloksnya naik.",
"Autoredoks: 1 zat jadi oksidator sekaligus reduktor. Contoh: Cl2 + H2O = HCl + HClO. Cl2 (0) jadi -1 dan +1.",
"Dalam Kehidupan: Karat besi, Pembakaran, Fotosintesis, Respirasi, Baterai/Aki, Pemurnian logam.",
"TRIK: Oksidasi=Naik. Reduksi=Turun. Oksidator=dirinya turun. Reduktor=dirinya naik."
])
+B("Bab 6: Stoikiometri — Komplit",[
"Mol: 1 mol = 6,02 x 10 pangkat 23 partikel (Avogadro).",
"Rumus: mol = massa / Mr. Partikel = mol x 6,02 x 10 pangkat 23. Volume STP (0C, 1 atm) = mol x 22,4 L. RTP = mol x 24,4 L.",
"Molaritas: M = mol / Volume (L). Pengenceran: M1 x V1 = M2 x V2.",
"Pereaksi Pembatas: Yang habis duluan, menentukan produk. Bagi mol masing-masing dengan koefisien, yang paling kecil itu pembatas.",
"Kadar: Persen massa = (massa zat / massa campuran) x 100 persen.",
"Rumus Empiris & Molekul: Empiris = perbandingan paling sederhana. Molekul = kelipatan empiris. Contoh: Empiris CH2O, Mr 180 = Molekul C6H12O6.",
"Contoh: 10g CaCO3 (Mr=100) = mol 0,1. CO2 yang dihasilkan 0,1 mol = 2,24 L di STP."
])
+B("Bab 7: Termokimia — Komplit",[
"Termokimia: Panas dalam reaksi. Sistem = yang diteliti. Lingkungan = sekitarnya.",
"Eksoterm: Melepas panas, lingkungan jadi panas. Delta H NEGATIF (-). Contoh: pembakaran, respirasi, kapur+air. Wadah terasa panas.",
"Endoterm: Menyerap panas, lingkungan jadi dingin. Delta H POSITIF (+). Contoh: es mencair, fotosintesis, cold pack. Wadah terasa dingin.",
"Entalpi: Delta H = H produk - H reaktan.",
"Kalorimeter: Alat ukur kalor. q = m x c x Delta T. c air=4,18 J/gC.",
"Hukum Hess: Delta H total tidak tergantung jalannya, hanya awal & akhir. Delta H total = jumlah Delta H tahap.",
"Rumus Delta H: Delta H = Jumlah Delta Hf produk - Jumlah Delta Hf reaktan (kalikan koefisien!).",
"Delta H dari Energi Ikatan: Delta H = Jumlah energi yang diputus (reaktan) - Jumlah energi yang dibentuk (produk).",
"TRIK: Eksoterm = Keluar panas, Delta H (-). Endoterm = Masuk panas, Delta H (+)."
])
+B("Bab 8: Laju & Kesetimbangan — Komplit",[
"Laju: Kecepatan berkurangnya pereaksi / bertambahnya produk. v = -Delta[reaktan]/Delta t = +Delta[produk]/Delta t.",
"Konsentrasi: Makin pekat, tumbukan makin sering = laju makin cepat. Paku di HCl pekat lebih cepat habis.",
"Suhu: Naik 10C = laju naik 2x. Karena energi kinetik naik. Makanan di kulkas awet.",
"Luas Permukaan: Makin halus, luas makin gede = laju makin cepat. Serbuk kayu lebih cepat terbakar dari gelondongan.",
"Katalis: Mempercepat TANPA ikut bereaksi. Cara: turunkan energi aktivasi. Contoh: enzim katalase, ragi.",
"Teori Tumbukan: Reaksi terjadi kalau tumbukan dengan energi lebih besar dari aktivasi dan arah tepat.",
"Kesetimbangan: Laju maju = mundur, konsentrasi tidak berubah (tapi reaksi tetap jalan, dinamis). Hanya reaksi bolak-balik.",
"Kc: Kc = [produk] pangkat koef / [reaktan] pangkat koef. Kc besar = produk banyak (ke kanan).",
"Le Chatelier: Jika diganggu, sistem bergeser melawan gangguan. Tambah reaktan = ke kanan. Naik suhu = ke endoterm. Naik tekanan = ke mol gas lebih kecil.",
"TRIK: Suhu naik 30C (3x10) = laju 2 pangkat 3 = 8x. Jangan salah pangkat!"
])},
matematika:{t:"🔢 BUPENA Matematika",c:"6 Bab • Komplit",w:"#f5a623",isi:
B("Bab 1: Fungsi — Komplit",[
"Fungsi: Relasi yang memasangkan SETIAP domain ke TEPAT 1 kodomain. Contoh: f(x)=2x+1 adalah fungsi.",
"Jenis: Injektif (satu-satu), Surjektif (onto, semua kodomain kebagian), Bijektif (keduanya = punya invers).",
"Komposisi: (f o g)(x)=f(g(x)). Kerjakan DALAM dulu (g), baru luar (f). TIDAK komutatif: f o g tidak sama dengan g o f.",
"Contoh: f(x)=2x+1, g(x)=x kuadrat. (f o g)=2x kuadrat+1. (g o f)=(2x+1) kuadrat=4x kuadrat+4x+1. Beda!",
"Invers: Kebalikan. Syarat: bijektif. Cara: y=f(x) = ubah jadi x=... (dalam y) = ganti x dengan y.",
"Rumus Cepat: Jika f(x)=(ax+b)/(cx+d), maka f invers(x)=(-dx+b)/(cx-a).",
"Invers Komposisi: (f o g) invers = g invers o f invers (dibalik!). Grafik f dan f invers simetris terhadap y=x.",
"TRIK: Soal (f o g)(2): cari g(2) dulu, baru masukin ke f. Lebih cepat!"
])
+B("Bab 2: Lingkaran — Komplit",[
"Pusat (0,0): x kuadrat+y kuadrat=r kuadrat. Contoh: x kuadrat+y kuadrat=25 = pusat (0,0), r=5.",
"Pusat (a,b): (x-a) kuadrat+(y-b) kuadrat=r kuadrat. Contoh: (x-2) kuadrat+(y+3) kuadrat=16 = pusat (2,-3), r=4. Hati-hati tanda!",
"Umum: x kuadrat+y kuadrat+Ax+By+C=0. Pusat=(-A/2,-B/2). r=akar((A/2) kuadrat+(B/2) kuadrat-C).",
"Kedudukan Titik: Substitusi titik, bandingkan dengan r kuadrat. Kurang dari r kuadrat di dalam, sama dengan r kuadrat di lingkaran, lebih dari r kuadrat di luar.",
"Kedudukan Garis: Hitung jarak pusat ke garis (d). d<r memotong 2 titik, d=r menyinggung, d>r tidak memotong.",
"Garis Singgung: Lewat titik di lingkaran: xx1+yy1=r kuadrat (pusat 0,0). Dengan gradien m: y=mx plus minus r akar(m kuadrat+1). Dari luar: ada 2 garis singgung.",
"Contoh: Pusat (3,4), r=5, titik (6,8) = jarak=5=r = di lingkaran."
])
+B("Bab 3: Statistika — Komplit",[
"Mean: Jumlah x / n. Data kelompok: Jumlah(f.x)/Jumlah f. Gabungan: (n1.x1+n2.x2)/(n1+n2).",
"Median: Urutkan dulu! n ganjil: data ke-(n+1)/2. n genap: rata-rata 2 tengah. Kelompok: Me=Tb+p x ((n/2-F)/f).",
"Modus: PALING SERING muncul. Kelompok: Mo=Tb+p x (d1/(d1+d2)). Bisa lebih dari 1 (bimodal).",
"Kuartil: Q1=25 persen, Q2=median=50 persen, Q3=75 persen. Desil=bagi 10, Persentil=bagi 100.",
"Jangkauan: R=terbesar-terkecil. Hamparan H=Q3-Q1. Simpangan Kuartil Qd=1/2(Q3-Q1).",
"Varians: Varians s kuadrat=Jumlah(x-mean) kuadrat/n. Simpangan baku s=akar varians. Makin kecil s, data makin seragam.",
"Histogram & Ogive: Histogram=diagram batang data kelompok. Ogive=grafik frekuensi kumulatif. Median bisa dari ogive.",
"Interpretasi: Mean sensitif terhadap outlier. Median lebih tahan. Kalau ada nilai 100 dan yang lain 5, mean gede, median tetap 5.",
"TRIK: Selalu urutkan dulu! Banyak salah median karena ga diurutkan."
])
+B("Bab 4: Peluang — Komplit",[
"Ruang Sampel: Semua hasil yang mungkin. Dadu: n(S)=6. 2 koin: n(S)=4.",
"Peluang: P(A)=n(A)/n(S). Nilai 0-1. P=0 mustahil, P=1 pasti. Contoh: dadu mata 6 = 1/6.",
"Komplemen: P(A aksen)=1-P(A). Contoh: bukan mata 6 = 5/6. Sering dipakai untuk soal paling sedikit 1.",
"Frekuensi Harapan: Fh=P(A) x n. Dadu 120x, harapan mata 6 = 1/6 x 120 = 20x.",
"Gabungan - Lepas: P(A gabung B)=P(A)+P(B). Contoh: dadu 1 atau 2 = 2/6.",
"Gabungan - Tidak Lepas: P(A gabung B)=P(A)+P(B)-P(A irisan B). Contoh: kartu As atau merah: 4/52+26/52-2/52=28/52.",
"Irisan - Bebas: P(A irisan B)=P(A) x P(B). Contoh: 2 dadu mata 6 dan 6 = 1/36.",
"Bersyarat: P(A|B)=P(A irisan B)/P(B). Dadu diketahui genap, peluang mata 6 = 1/3.",
"Permutasi vs Kombinasi: Permutasi=urutan penting (juara 1,2,3). Kombinasi=urutan tidak penting (pilih tim). Kata urutan/jabatan = Permutasi. Pilih/tim = Kombinasi.",
"Contoh: Kotak 3 merah, 2 putih. Ambil 2 sekaligus, peluang keduanya merah = C(3,2)/C(5,2)=3/10."
])
+B("Bab 5: Polinomial — Komplit",[
"Polinomial: a_n x^n + ... + a0. n=derajat. Contoh: 2x pangkat 3+3x kuadrat-5x+1, derajat 3.",
"Nilai: P(k)=substitusi x=k. Bisa pakai substitusi langsung atau Horner (lebih cepat).",
"Teorema Sisa: Jika P(x) dibagi (x-k), sisa=P(k). Jika dibagi (ax-b), sisa=P(b/a). Jika dibagi (x-a)(x-b), sisa=px+q.",
"Teorema Faktor: Jika P(k)=0, maka (x-k) adalah FAKTOR. Sebaliknya, jika (x-k) faktor, maka P(k)=0.",
"Cari Akar: Coba faktor dari konstanta / koefisien utama. Contoh: P(x)=x kuadrat-5x+6, coba x=2 = 0 = (x-2) faktor. Bagi, dapat (x-3) = akar 2 dan 3.",
"Jumlah & Hasil Kali Akar: ax kuadrat+bx+c=0: x1+x2=-b/a, x1.x2=c/a. Kubik: x1+x2+x3=-b/a, x1x2+x1x3+x2x3=c/a, x1x2x3=-d/a.",
"Horner: Tulis koefisien, bawa turun, kali, tambah. Baris terakhir=sisa. Sangat cepat untuk ujian.",
"Contoh: P(x)=x pangkat 3-2x kuadrat+3x-4 dibagi (x-2): sisa=P(2)=2."
])
+B("Bab 6: Matriks — Komplit",[
"Matriks: Susunan bilangan dalam baris & kolom. Ordo=baris x kolom. Elemen a_ij=baris i kolom j.",
"Jenis: Persegi, Diagonal, Identitas (I, diagonal 1), Nol, Transpos (tukar baris-kolom), Simetris (A=A transpos), Singular (det=0, ga punya invers).",
"Penjumlahan: Ordo HARUS sama, jumlahkan seletak.",
"Perkalian: Baris x Kolom. Syarat: kolom kiri = baris kanan. Hasil: baris kiri x kolom kanan. TIDAK komutatif: A x B tidak sama dengan B x A.",
"Determinan 2x2: [[a,b],[c,d]] = det=a.d-b.c.",
"Determinan 3x3: Pakai Sarrus (tambah 2 kolom, diagonal kanan - kiri) atau ekspansi kofaktor.",
"Invers 2x2: A invers=1/det x [[d,-b],[-c,a]]. Syarat: det tidak sama dengan 0.",
"Sifat Invers: A x A invers=I. (A x B) invers=B invers x A invers (dibalik!).",
"Persamaan: A x X=B = X=A invers x B. X x A=B = X=B x A invers. Jangan kebalik!",
"Contoh: A=[[2,1],[3,4]], det=5, A invers=1/5 [[4,-1],[-3,2]]."
])},
indonesia:{t:"📚 BUPENA Indonesia",c:"5 Bab • Komplit",w:"#2196f3",isi:
B("Bab 1: Argumentasi — Komplit",[
"Pengertian: Teks yang meyakinkan pembaca bahwa pendapat penulis benar, dengan bukti, data, dan alasan logis. Bukan sekadar ngotot, tapi ada data.",
"Struktur: 1) Pendahuluan: latar + tesis. 2) Tubuh: argumen + bukti (data, fakta, contoh, kutipan ahli). 3) Simpulan: penegasan ulang + saran.",
"Ciri: Ada pendapat, ada bukti, bahasa baku, logis, konjungsi: karena, sebab, oleh karena itu, jadi, berdasarkan data.",
"Fakta: Bisa dibuktikan. Contoh: Indonesia merdeka 17 Agustus 1945. Penduduk 270 juta.",
"Opini: Pendapat pribadi. Contoh: Menurut saya, belajar pagi lebih efektif.",
"Jenis Argumen: Sebab-akibat, contoh, otoritas (kata ahli), perbandingan, definisi.",
"TRIK: Mana yang fakta? cari yang ada angka/tanggal dan bisa dibuktikan. Simpulan? cari kalimat terakhir yang mengulang tesis."
])
+B("Bab 2: Cerpen — Komplit",[
"Pengertian: Cerita pendek, 1 konflik, 1 tokoh utama, 1 peristiwa, selesai dibaca sekali duduk (kurang dari 10.000 kata).",
"Unsur Intrinsik: 1) Tema, 2) Tokoh & Penokohan (protagonis baik, antagonis jahat, tritagonis penengah), 3) Alur (maju/mundur/campuran), 4) Latar (tempat, waktu, suasana), 5) Sudut Pandang (aku/dia), 6) Amanat, 7) Gaya Bahasa.",
"Unsur Ekstrinsik: Latar belakang pengarang, kondisi sosial-budaya, nilai agama, ekonomi, politik saat ditulis.",
"Alur: Maju: urut awal-akhir. Mundur: mulai dari akhir/tengah lalu flashback. Campuran: gabungan.",
"TRIK: Tentukan tema, tokoh, alur, latar, amanat. Cari bukti kalimatnya."
])
+B("Bab 3: Negosiasi — Komplit",[
"Pengertian: Tawar-menawar untuk capai kesepakatan yang menguntungkan kedua belah pihak (win-win). Bukan menang-kalah.",
"Struktur: 1) Orientasi: salam, perkenalan. 2) Pengajuan: tawar-menawar. 3) Penawaran: tawaran balik. 4) Persetujuan: deal.",
"Ciri: Ada 2 pihak, ada beda kepentingan, ada tawar-menawar, ada kesepakatan, bahasa persuasif & sopan, ada angka/harga.",
"Strategi: Jual: tawar tinggi dulu baru turun. Beli: tawar rendah dulu baru naik. Beri alasan, cari jalan tengah, jangan langsung terima tawaran pertama.",
"Kalimat: Bagaimana kalau..., Saya bisa kasih harga segini kalau..., Itu sudah harga terbaik...",
"Contoh: Tawar harga di pasar, negosiasi gaji, negosiasi sewa kos.",
"Beda dengan Debat: Debat=menang-kalah, siapa paling benar. Negosiasi=cari titik tengah, sama-sama untung.",
"TRIK: Mana kalimat negosiasi? cari yang ada tawar-menawar / angka / penawaran."
])
+B("Bab 4: Biografi — Komplit",[
"Biografi: Kisah hidup yang ditulis ORANG LAIN. Berdasarkan wawancara, dokumen. Ciri: orang ketiga (dia, beliau), objektif.",
"Autobiografi: Kisah hidup yang ditulis SENDIRI oleh tokohnya. Ciri: orang pertama (aku, saya), subjektif, lebih personal.",
"Struktur: 1) Orientasi: siapa, lahir kapan, dimana, keluarga. 2) Peristiwa Penting: perjalanan, perjuangan, karya, konflik. 3) Reorientasi: simpulan, pesan.",
"Ciri Bahasa: Kata ganti orang, kata kerja lampau (telah, sudah, pernah), keterangan waktu (pada tahun..., ketika...).",
"Nilai: Keteladanan, perjuangan, kerja keras, kejujuran, pantang menyerah.",
"TRIK: Biografi=orang lain yang nulis. Autobiografi=AUTO=sendiri."
])
+B("Bab 5: Karya Ilmiah — Komplit",[
"Pengertian: Karangan berdasarkan penelitian, data, fakta, metode ilmiah. Ciri: baku, objektif, sistematis, tidak mengarang, ada sumber.",
"Jenis: Makalah, Laporan Penelitian, Skripsi, Tesis, Disertasi, Artikel Jurnal.",
"Struktur: 1) Pendahuluan: latar, rumusan masalah, tujuan, manfaat. 2) Kajian Pustaka: teori. 3) Metode: observasi, wawancara, angket, eksperimen. 4) Hasil & Pembahasan. 5) Simpulan & Saran. 6) Daftar Pustaka.",
"Kutipan Langsung: Persis sama, pakai petik. Contoh: Menurut KBBI, bahasa adalah...",
"Kutipan Tidak Langsung: Parafrase / ditulis ulang dengan bahasa sendiri, tanpa petik, tetap cantumkan sumber.",
"Daftar Pustaka: Nama Penulis. (Tahun). Judul. Kota: Penerbit. Urut abjad. Contoh: Keraf, G. (2010). Argumentasi dan Narasi. Jakarta: Gramedia.",
"Plagiarisme: Menyontek tanpa cantumkan sumber. Dilarang! Harus parafrase + cantumkan sumber.",
"TRIK: Kutipan langsung? cari yang ada petik dan persis. Tidak langsung? cari parafrase, ga ada petik."
])},
english:{t:"🇬🇧 BUPENA English",c:"5 Unit • Komplit",w:"#e91e63",isi:
B("Unit 1: Opinion & Suggestion — Komplit",[
"Opinion: I think..., In my opinion..., I believe..., In my view..., As far as I am concerned... Contoh: I think learning English is fun.",
"Asking Opinion: What do you think about...? What is your opinion on...? How do you feel about...?",
"Agreement: I agree. I totally agree. You are right. That is true. I could not agree more.",
"Disagreement: I disagree. I do not think so. I am afraid I disagree.",
"Suggestion: You should..., You had better..., Why do not you...?, How about...?, I suggest you... Contoh: You should study harder.",
"Offer: Can I help you? Shall I...? Would you like me to...?",
"Structure: Opinion + Reason + Example. Contoh: I think online learning is good (opinion) because it is flexible (reason).",
"TRIK: Should untuk saran. Must untuk kewajiban kuat. Could untuk kemungkinan / sopan."
])
+B("Unit 2: Narrative — Komplit",[
"Pengertian: Teks yang menceritakan kisah (dongeng, legenda, fabel) untuk menghibur & memberi pesan moral. Pakai Past Tense.",
"Struktur: 1) Orientation: siapa, kapan, dimana (Once upon a time...). 2) Complication: muncul masalah (One day, suddenly...). 3) Resolution: masalah selesai (Finally...). 4) Reorientation: pesan moral.",
"Ciri: Past Tense (Verb 2), kata waktu lampau (once, one day, long ago), kata urutan (first, then, after that, finally), dialog langsung.",
"Jenis: Fable (hewan bisa bicara, Kancil), Legend (Malin Kundang, Sangkuriang), Fairy Tale (Cinderella), Myth (dewa), Folktale (cerita rakyat).",
"Past Tense: Regular: verb+ed (walked). Irregular: berubah (go-went, see-saw, buy-bought). Harus dihafal yang irregular!",
"Past Continuous: was/were + verb-ing. While I was sleeping, someone knocked.",
"TRIK: Ada Once upon a time + One day + Finally = pasti Narrative."
])
+B("Unit 3: Analytical — Komplit",[
"Pengertian: Teks yang menyampaikan pendapat + argumen untuk meyakinkan pembaca bahwa pendapatnya benar. Fokus: meyakinkan, bukan menyuruh.",
"Struktur: 1) Thesis: pendapat/isu. 2) Arguments: argumen + bukti (First, Second, Furthermore...). 3) Reiteration: pengulangan pendapat/simpulan.",
"Ciri: Simple Present, kata argumentatif (first, second, furthermore, moreover, in conclusion), ada data/fakta, bahasa formal.",
"Contoh Topik: Smoking should be banned, Online learning is effective, Social media is dangerous.",
"Beda dengan Hortatory: Analytical: hanya meyakinkan, simpulan=Reiteration (mengulang). Hortatory: meyakinkan + menyuruh, simpulan=Recommendation (saran).",
"Kata Penghubung: First, Secondly, Furthermore, Moreover, In addition, In conclusion, Therefore."
])
+B("Unit 4: Hortatory — Komplit",[
"Pengertian: Teks yang menyampaikan pendapat + memberi saran agar pembaca MELAKUKAN sesuatu. Lebih kuat dari Analytical.",
"Struktur: 1) Thesis. 2) Arguments. 3) Recommendation: saran (should, ought to, must, let us).",
"Ciri: Simple Present, modal: should, ought to, must, had better. Kata: In conclusion, I recommend, We should...",
"Contoh: We should recycle waste, Students should read more books, We must protect the environment.",
"TRIK: Ada should / must / recommendation / I suggest di akhir = Hortatory. Tidak ada saran, hanya mengulang = Analytical."
])
+B("Unit 5: Song & Figurative — Komplit",[
"Metaphor: Perumpamaan LANGSUNG, tanpa like/as. Contoh: You are my sunshine. Life is a journey.",
"Simile: Pakai like/as. Contoh: As brave as a lion. White as snow. As busy as a bee.",
"Personification: Benda mati seolah hidup. Contoh: The wind whispered. The sun smiled.",
"Hyperbole: Berlebihan. Contoh: I am so hungry I could eat a horse.",
"Irony: Kebalikan dari yang dimaksud. Contoh: Hujan deras, bilang What a beautiful day!",
"Symbol: Lambang. White=purity, Red=love/danger, Dove=peace.",
"Message: Cari tema, perasaan penyanyi, pesan moral. Jangan terjemahkan kata per kata.",
"TRIK: Ada like/as = Simile. Tidak ada = Metaphor. Benda mati beraksi kayak manusia = Personification."
])},
biologi:{t:"🧬 BUPENA Biologi",c:"6 Bab • Komplit",w:"#4caf50",isi:
B("Bab 1: Sel — Komplit",[
"Teori Sel: 1) Semua makhluk hidup tersusun dari sel. 2) Sel adalah unit terkecil kehidupan. 3) Semua sel berasal dari sel sebelumnya (Omnis cellula e cellula).",
"Prokariotik: Tidak punya inti sejati, tidak punya organel bermembran. Contoh: Bakteri. Ukuran kecil (1-10 mikrometer). Punya: dinding sel, membran, ribosom, plasmid, flagel.",
"Eukariotik: Punya inti sejati. Contoh: Hewan, tumbuhan, jamur. Ukuran lebih besar (10-100 mikrometer). Punya organel lengkap.",
"Nukleus: Pusat kontrol, berisi DNA. Atur pembelahan, pewarisan sifat, sintesis protein.",
"Mitokondria: Pusat energi, hasilkan ATP lewat respirasi. Punya DNA sendiri. Disebut pabrik energi.",
"Ribosom: Tempat sintesis protein.",
"RE: Kasar: ada ribosom, buat protein. Halus: ga ada ribosom, buat lipid, detoks.",
"Golgi: Modifikasi, sortir, kemas protein & lipid untuk dikirim.",
"Lisosom: Pencernaan intrasel, berisi enzim. Hanya di hewan.",
"Vakuola: Hewan: kecil, banyak. Tumbuhan: besar, 1, jaga tekanan turgor.",
"Kloroplas: Hanya tumbuhan & alga. Tempat fotosintesis. Berisi klorofil.",
"Dinding Sel: Tumbuhan: selulosa. Jamur: kitin. Bakteri: peptidoglikan. Hewan: TIDAK punya.",
"Membran: Fosfolipid bilayer, selektif permeabel.",
"Transport: Difusi (pekat ke encer), Osmosis (air encer ke pekat), Transport Aktif (butuh ATP, melawan gradien), Endositosis (masuk), Eksositosis (keluar).",
"TRIK: Mitokondria=Energi. Ribosom=Protein. Nukleus=DNA. Kloroplas=Fotosintesis. Lisosom=Pencernaan."
])
+B("Bab 2: Jaringan — Komplit",[
"Meristem: Jaringan muda, aktif membelah. Apikal (ujung akar & batang = tinggi), Lateral (kambium = diameter), Interkalar (ruas rumput).",
"Epidermis: Lapisan terluar, pelindung. Di daun ada stomata + kutikula. Di akar ada rambut akar.",
"Parenkim: Jaringan dasar, dinding tipis. Fungsi: fotosintesis, penyimpanan (umbi).",
"Kolenkim: Penyangga tumbuhan muda, dinding menebal tidak merata, masih hidup. Contoh: batang seledri.",
"Sklerenkim: Penyangga tumbuhan tua, dinding tebal, sel mati. Serat & sklereid (kulit kacang).",
"Xilem: Pembuluh kayu. Angkut AIR + mineral dari akar ke daun. Sel mati. SATU ARAH ke atas.",
"Floem: Pembuluh tapis. Angkut HASIL FOTOSINTESIS (gula) dari daun ke seluruh tubuh. Sel hidup. DUA ARAH.",
"Epitel (Hewan): Pelapis permukaan (kulit, usus). Bentuk: pipih, kubus, silindris.",
"Ikat (Hewan): Pengikat & penyokong. Tulang, tulang rawan, darah, lemak, tendon (otot ke tulang), ligamen (tulang ke tulang).",
"Otot (Hewan): Polos (tidak sadar, organ dalam, 1 inti), Lurik (sadar, menempel tulang, banyak inti), Jantung (di jantung, bercabang, tidak sadar).",
"Saraf: Neuron + neuroglia. Hantar impuls. Neuron: dendrit (terima), badan sel, akson (kirim).",
"TRIK: Xilem=Air naik (X ke atas). Floem=Food ke mana-mana."
])
+B("Bab 3: Gerak & Otot — Komplit",[
"Rangka: Penyangga, pelindung organ (tengkorak lindungi otak, rusuk lindungi jantung/paru), tempat melekat otot, tempat buat sel darah (sumsum), simpan kalsium.",
"Tulang Rawan: Lentur, tidak ada pembuluh darah. Contoh: telinga, hidung. Pada bayi banyak, makin tua jadi keras.",
"Tulang Keras: Keras, ada osteosit, kalsium. Contoh: paha (femur, terpanjang & terkuat).",
"Engsel: Gerak 1 arah (buka-tutup) seperti pintu. Contoh: lutut, siku.",
"Peluru: Gerak segala arah (360 derajat). Contoh: bahu, panggul.",
"Putar: Gerak memutar. Contoh: leher.",
"Pelana: Gerak 2 arah. Contoh: ibu jari.",
"Otot & Kontraksi: Fleksor (tekuk, bisep) & Ekstensor (lurus, trisep) bekerja berpasangan. Butuh ATP + Ca2+. Teori sliding filament: aktin & miosin saling tarik.",
"Gangguan: Osteoporosis (keropos, kurang kalsium), Artritis (radang sendi), Kram, Tetanus, Kifosis (bungkuk ke belakang), Lordosis (ke depan), Skoliosis (bengkok samping), Patah tulang, Dislokasi.",
"TRIK: Engsel=Pintu. Peluru=Bola. Putar=Leher."
])
+B("Bab 4: Darah — Komplit",[
"Jantung: 4 ruang: Atrium kanan, Ventrikel kanan, Atrium kiri, Ventrikel kiri. Kanan: darah kotor (CO2). Kiri: darah bersih (O2).",
"Peredaran Kecil: Ventrikel kanan = Arteri Pulmonalis = Paru-paru (tukar CO2 jadi O2) = Vena Pulmonalis = Atrium kiri. Tujuan: ambil O2 di paru.",
"Peredaran Besar: Ventrikel kiri = Aorta = Seluruh tubuh = Vena Cava = Atrium kanan. Tujuan: kirim O2 + nutrisi, ambil CO2 + sampah.",
"Arteri: Dinding tebal, elastis, tekanan tinggi, bawa darah dari jantung. Kecuali arteri pulmonalis (bawa darah kotor).",
"Vena: Dinding tipis, ada katup, tekanan rendah, bawa darah ke jantung. Kecuali vena pulmonalis (bawa darah bersih).",
"Kapiler: Paling kecil, dinding 1 lapis, tempat pertukaran O2, CO2, nutrisi.",
"Eritrosit: Bikonkaf, tidak punya inti, berisi hemoglobin, umur 120 hari, dibuat di sumsum, dihancurkan di limpa/hati. Bawa O2 & CO2.",
"Leukosit: Punya inti, tidak berwarna, bisa fagositosis. Lawan penyakit. Jenis: Neutrofil, Limfosit (buat antibodi), Monosit, Eosinofil, Basofil. Normal: 5.000-10.000/mm3. Naik = infeksi.",
"Trombosit: Pecahan megakariosit, tidak punya inti. Pembekuan darah. Luka: trombosit pecah = trombin = fibrinogen jadi fibrin (benang) = sumbat luka.",
"Plasma: 55 persen darah, cairan kuning: air 90 persen, protein (albumin, globulin, fibrinogen), garam, hormon.",
"Golongan Darah: A (antigen A), B (antigen B), AB (A+B, penerima universal), O (tanpa antigen, pendonor universal). Rhesus: Rh+ (punya D), Rh- (tidak punya).",
"Tekanan: Sistol (kontraksi, normal 120) / Diastol (relaksasi, normal 80). Hipertensi: lebih dari 140/90. Hipotensi: kurang dari 90/60.",
"Penyakit: Anemia (Hb kurang), Leukemia (kanker darah putih), Hemofilia (susah beku), Jantung koroner, Stroke, Hipertensi, Varises.",
"TRIK: Arteri=dari jantung (Away). Vena=ke jantung. AB penerima universal, O pendonor universal."
])
+B("Bab 5: Pencernaan & Pernapasan — Komplit",[
"Mulut: Mekanik (gigi) + kimiawi (amilase). Gigi: seri (potong), taring (sobek), geraham (giling). Saliva: amilase ubah amilum = maltosa.",
"Kerongkongan: Saluran mulut ke lambung. Gerak peristaltik dorong makanan. Ada katup biar ga balik.",
"Lambung: pH asam (1,5-2) karena HCl. Enzim: Pepsin (protein = pepton), Renin (susu = kasein), Lipase. HCl: bunuh kuman + aktifkan pepsin. Hasil: kim.",
"Usus Halus: Tempat pencernaan & penyerapan utama. Duodenum: terima getah pankreas + empedu. Jejunum & Ileum: penyerapan + vili. Pankreas: Amilase, Tripsin (protein = asam amino), Lipase (lemak = asam lemak + gliserol). Empedu: emulsikan lemak.",
"Usus Besar: Serap air + vitamin K. Sisa jadi feses. Ada apendiks.",
"Gangguan Pencernaan: Maag, Diare, Sembelit, Sariawan, Usus buntu, Hepatitis, Batu empedu.",
"Pernapasan: Hidung (filter, hangatkan, lembabkan), Faring, Laring (pita suara), Trakea, Bronkus, Bronkiolus, Alveolus (kantong kecil, tempat pertukaran O2 & CO2).",
"Mekanisme Napas: Inspirasi (hirup): diafragma turun, rongga dada besar, udara masuk. Ekspirasi: diafragma naik, udara keluar. Normal: 12-20x/menit.",
"Volume Paru: Tidal 500 mL, Cadangan inspirasi 3000 mL, Cadangan ekspirasi 1100 mL, Residu 1200 mL, Vital 4800 mL, Total 6000 mL.",
"Transport: O2 diikat Hb jadi HbO2 di paru, dilepas di jaringan. CO2: bikarbonat 60 persen, karbamino 30 persen, larut 10 persen.",
"Gangguan Napas: Asma, Bronkitis, Pneumonia, TBC, Emfisema, Kanker paru, Influenza.",
"Enzim Wajib: Amilase=Amilum ke Gula. Pepsin=Protein ke Pepton. Tripsin=Protein ke Asam amino. Lipase=Lemak ke Asam lemak."
])
+B("Bab 6: Ekskresi — Komplit",[
"Ekskresi: Pengeluaran zat sisa metabolisme yang beracun. Beda dengan defekasi (feses) & sekresi (zat berguna, hormon/enzim).",
"Ginjal: 2 buah, bentuk kacang, di pinggang. Saring darah, buat urine, atur air, garam, pH, tekanan darah, buat eritropoetin & vitamin D aktif.",
"Nefron: Unit terkecil ginjal, sekitar 1 juta per ginjal. Glomerulus, Kapsul Bowman, Tubulus proksimal, Lengkung Henle, Tubulus distal, Kolektivus.",
"Proses Urine: 1) Filtrasi (saring di glomerulus = urine primer). 2) Reabsorpsi (serap kembali di proksimal + Henle = urine sekunder). 3) Augmentasi (tambah di distal = urine sesungguhnya).",
"Urine Normal: Kuning jernih, pH 4,5-8, berisi air, urea, garam. Tidak ada glukosa & protein. Ada glukosa = diabetes. Ada protein = ginjal bocor.",
"Kulit: Ekskresi keringat (air + garam + urea). Fungsi lain: pelindung, atur suhu, indra peraba, buat vitamin D.",
"Hati: Ekskresi bilirubin (dari Hb rusak = empedu = feses kuning), urea, detoks racun/obat/alkohol.",
"Paru-paru: Ekskresi CO2 + uap air saat bernapas.",
"Gangguan: Gagal ginjal (harus cuci darah/dialisis/transplantasi), Batu ginjal, Diabetes melitus (glukosa di urine), Diabetes insipidus (urine banyak encer, ADH kurang), Albuminuria (protein di urine), Nefritis, Hepatitis, Sirosis.",
"TRIK: Filtrasi=Saring. Reabsorpsi=Serap kembali. Augmentasi=Tambah. Urutan: F-R-A."
])},
pancasila:{t:"🇮🇩 BUPENA Pancasila",c:"6 Bab • Komplit",w:"#e53935",isi:
B("Bab 1: Pancasila — Komplit",[
"Pengertian: Dasar negara & ideologi Indonesia. Panca=lima, Sila=dasar. Digali dari nilai bangsa sendiri.",
"Sejarah: 1 Juni 1945: Soekarno pidato Pancasila. 22 Juni 1945: Piagam Jakarta (ada 7 kata syariat). 18 Agustus 1945: PPKI hapus 7 kata itu, jadi Pancasila final, agar semua agama adil & bersatu.",
"Sila 1: Ketuhanan YME. Percaya Tuhan, toleransi, tidak memaksakan agama. Lambang: Bintang.",
"Sila 2: Kemanusiaan yang Adil & Beradab. Sama derajat, saling hormati, junjung HAM, tidak bully, tidak rasis. Lambang: Rantai.",
"Sila 3: Persatuan Indonesia. Cinta tanah air, jaga persatuan, rela berkorban, tidak tawuran. Lambang: Pohon Beringin.",
"Sila 4: Kerakyatan yang Dipimpin Hikmat dalam Permusyawaratan/Perwakilan. Demokrasi, musyawarah mufakat, hargai pendapat. Lambang: Kepala Banteng.",
"Sila 5: Keadilan Sosial bagi Seluruh Rakyat Indonesia. Adil, pemerataan, sejahtera untuk semua, tidak korupsi. Lambang: Padi & Kapas.",
"Fungsi: Dasar negara, Ideologi, Pandangan hidup, Kepribadian bangsa, Pemersatu, Filter budaya asing.",
"TRIK: 1=Bintang, 2=Rantai, 3=Beringin, 4=Banteng, 5=Padi Kapas. Toleransi=1, Tidak bully/HAM=2, Cinta tanah air=3, Musyawarah=4, Bantuan/adil=5."
])
+B("Bab 2: UUD 1945 — Komplit",[
"Pengertian: Konstitusi / hukum dasar tertulis tertinggi. Semua peraturan di bawahnya harus sesuai UUD. Disahkan 18 Agustus 1945.",
"Kedudukan: Tertinggi: 1) UUD, 2) Tap MPR, 3) UU/Perppu, 4) PP, 5) Perpres, 6) Perda. UU yang bertentangan dengan UUD bisa dibatalkan MK.",
"Pembukaan: 4 alinea. 1: Kemerdekaan hak segala bangsa. 2: Cita-cita merdeka, bersatu, berdaulat, adil, makmur. 3: Pernyataan kemerdekaan (atas berkat rahmat Allah). 4: Tujuan negara + Pancasila. Pembukaan TIDAK boleh diubah.",
"Pasal Penting: Pasal 1 Ayat 1: Negara kesatuan berbentuk republik. Ayat 2: Kedaulatan di tangan rakyat. Ayat 3: Negara hukum. Pasal 27: Sama di depan hukum, wajib bela negara. Pasal 28: Berserikat, berkumpul, berpendapat. Pasal 29: Berdasar Ketuhanan, jamin kemerdekaan beragama. Pasal 31: Berhak pendidikan. Pasal 33: Perekonomian usaha bersama, bumi & air dikuasai negara. Pasal 34: Fakir miskin dipelihara negara.",
"Amandemen: 4x (1999, 2000, 2001, 2002). Batasi presiden maks 2 periode, HAM lebih lengkap, DPD, MK, KY, pemilu langsung.",
"Lembaga: MPR (ubah UUD, lantik presiden), DPR (buat UU, anggaran, awasi), DPD (wakil daerah), Presiden (eksekutif), MA (peradilan tertinggi), MK (uji UU, sengketa pemilu), KY (jaga hakim), BPK (periksa keuangan).",
"TRIK: Kedaulatan di tangan rakyat = Pasal 1 Ayat 2. Negara hukum = Pasal 1 Ayat 3."
])
+B("Bab 3: HAM — Komplit",[
"Pengertian: Hak yang melekat sejak lahir, anugerah Tuhan, tidak bisa dicabut. Berlaku untuk semua orang, tanpa beda suku, agama, gender.",
"Ciri: Hakiki (dari lahir), Universal (semua orang), Tidak bisa dicabut, Tidak bisa dibagi.",
"Jenis: Sipil (hidup, bebas dari penyiksaan, berpendapat, beragama), Politik (pilih & dipilih), Ekonomi (bekerja, upah layak), Sosial-Budaya (pendidikan, kesehatan), Hukum (sama di depan hukum, praduga tak bersalah).",
"HAM di UUD: Pasal 28A-28J. 28A: Hidup. 28B: Berkeluarga. 28C: Pendidikan. 28D: Pekerjaan layak. 28E: Beragama & berpendapat. 28F: Komunikasi & info. 28G: Perlindungan diri. 28H: Sejahtera. 28I: Tidak disiksa. 28J: Wajib hormati HAM orang lain.",
"Kewajiban Asasi: Wajib hormati HAM orang lain. Hakmu berakhir saat hak orang lain mulai. Bebas berpendapat, tapi tidak boleh fitnah / ujaran kebencian.",
"Pelanggaran: Ringan: bully, diskriminasi, tidak kasih upah layak. Berat: genosida, kejahatan kemanusiaan, penyiksaan sistematis. Contoh: Holocaust, Apartheid.",
"Penegakan: Komnas HAM, Pengadilan HAM, UU 39/1999 tentang HAM, UU 26/2000 tentang Pengadilan HAM.",
"TRIK: Hak hidup = 28A. Pendidikan = 28C. Beragama = 28E."
])
+B("Bab 4: Bhinneka — Komplit",[
"Arti: Bhinneka=berbeda-beda, Tunggal=satu, Ika=itu. Berbeda-beda tetapi tetap satu jua. Semboyan di Garuda, dari kitab Sutasoma karya Mpu Tantular (Majapahit).",
"Keberagaman: Suku: 1.300+ (Jawa, Sunda, Batak, Minang, Bugis, Dayak, Papua). Bahasa: 700+. Agama: Islam, Kristen, Katolik, Hindu, Buddha, Konghucu + kepercayaan lokal. Pulau: 17.000+.",
"Faktor: Letak geografis (kepulauan), Sejarah (perdagangan, migrasi), Kondisi alam, Agama.",
"Manfaat: Kaya budaya, pariwisata menarik, saling belajar, ekonomi kreatif.",
"Ancaman: Etnosentrisme (merasa suku sendiri paling hebat), Stereotip, Diskriminasi & rasisme, Konflik SARA, Fanatisme berlebihan.",
"Cara Jaga: Toleransi, Gotong royong, Pendidikan multikultural, Tidak sebar hoaks SARA, Bangga jadi Indonesia.",
"Integrasi: Penyatuan berbagai kelompok jadi satu Indonesia. Pendorong: Pancasila, UUD, bahasa Indonesia, bendera, lagu kebangsaan, sejarah perjuangan bersama. Penghambat: ketidakadilan, kemiskinan, korupsi, hoaks.",
"Contoh: Sumpah Pemuda 1928: beda suku, bahasa, tapi sepakat 1 tanah air, 1 bangsa, 1 bahasa: Indonesia.",
"TRIK: Semboyan = Bhinneka Tunggal Ika. Kitab = Sutasoma, Mpu Tantular."
])
+B("Bab 5: Demokrasi — Komplit",[
"Pengertian: Dari Yunani: Demos=rakyat, Kratos=kekuasaan. Pemerintahan dari rakyat, oleh rakyat, untuk rakyat (Lincoln).",
"Prinsip: Kedaulatan rakyat, Persamaan di depan hukum, Kebebasan berpendapat yang bertanggung jawab, Pemilu bebas & jujur, Mayoritas + hargai minoritas, Pers bebas, Pembatasan kekuasaan.",
"Langsung vs Tidak Langsung: Langsung: rakyat langsung voting (Yunani kuno, referendum). Tidak langsung: rakyat pilih wakil (DPR, Presiden) yang memutuskan. Indonesia pakai tidak langsung.",
"Demokrasi Pancasila: Khas Indonesia, berdasar Pancasila, mengutamakan musyawarah mufakat, menghargai HAM, berketuhanan, berkeadilan. Beda dengan liberal (bebas banget) & komunis (semua diatur negara).",
"Pemilu: Sarana pilih pemimpin. Asas: Luber Jurdil (Langsung, Umum, Bebas, Rahasia, Jujur, Adil). 5 tahun sekali. Syarat: WNI 17+ atau sudah menikah.",
"Partisipasi: Voting, ikut organisasi, demo damai yang tertib, kritik lewat media, musyawarah, gotong royong.",
"Tantangan: Politik uang, hoaks, golput, apatis, korupsi, intoleransi.",
"Di Sekolah: Musyawarah kelas, voting ketua OSIS, hargai pendapat yang beda, tidak memaksakan kehendak.",
"TRIK: Demokrasi=Rakyat berkuasa. Luber Jurdil=asas pemilu. Musyawarah mufakat=ciri Demokrasi Pancasila."
])
+B("Bab 6: Hak & Kewajiban — Komplit",[
"Warga Negara: Orang yang secara hukum jadi anggota suatu negara. WNI diatur UU 12/2006. Bisa karena: kelahiran, perkawinan, naturalisasi.",
"Hak: Hidup, Pendidikan (Pasal 31), Pekerjaan & penghidupan layak (Pasal 27 Ayat 2), Beragama (Pasal 29), Berserikat & berpendapat (Pasal 28), Perlindungan hukum, Pilih & dipilih, Kesehatan, Punya properti.",
"Kewajiban: Taat hukum & UUD (Pasal 27 Ayat 1), Bela negara (Pasal 27 Ayat 3, Pasal 30), Bayar pajak (Pasal 23A), Ikut pendidikan dasar, Hormati HAM orang lain, Jaga lingkungan, Hormati lambang negara.",
"Hak vs Kewajiban: Hak=apa yang kita TERIMA. Kewajiban=apa yang harus kita LAKUKAN. Keduanya seimbang, tidak boleh hanya menuntut hak tapi lupa kewajiban.",
"Bela Negara: Bukan hanya perang! Belajar sungguh-sungguh, taat hukum, jaga lingkungan, tidak sebar hoaks, cinta produk Indonesia, ikut upacara, jadi relawan. Fisik: TNI, Polri. Non-fisik: semua warga.",
"Pajak: Iuran wajib untuk negara, dipakai untuk pembangunan: jalan, sekolah, rumah sakit, gaji guru, bansos. Jenis: PPh, PPN, PBB, Bea Cukai.",
"TRIK: Hak=Dapat. Kewajiban=Lakukan. Bela negara=Pasal 27 Ayat 3 + Pasal 30. Pajak=Pasal 23A."
])},
arab:{t:"🕌 BUPENA Arab",c:"5 Bab • Komplit",w:"#009688",isi:
B("Bab 1: Isim, Fiil, Harf — Komplit",[
"Isim: Kata benda / nama. Contoh: kitab (buku), madrasah (sekolah), Muhammad. Ciri: bisa pakai al-, bisa tanwin, bisa didahului huruf jar.",
"Fiil: Kata kerja. Contoh: kataba (telah menulis), yaqrau (sedang membaca), udrus (belajarlah!). Berubah sesuai waktu & pelaku.",
"Harf: Kata sambung, tidak punya arti sendiri. Contoh: fi (di), ila (ke), min (dari), ala (di atas).",
"Isim: Mudzakkar (laki-laki, walad) & Muannats (perempuan, bint, biasanya akhiran tah marbutah). Mufrad (1), Mutsanna (2, akhiran an), Jama (banyak).",
"Fiil: Madhi (lampau), Mudhori (sekarang/akan), Amr (perintah).",
"TRIK: Bisa dikasih al- = Isim. Bisa dikasih sudah/sedang/akan = Fiil. Ga bisa sendiri = Harf."
])
+B("Bab 2: Mubtada & Khobar — Komplit",[
"Jumlah Ismiyyah: Kalimat yang dimulai Isim. Terdiri dari Mubtada + Khobar. Contoh: Muhammad tholib (Muhammad adalah pelajar).",
"Mubtada: Subjek. Selalu marfu (dhommah). Contoh: Al-kitab jadid = Al-kitab adalah mubtada.",
"Khobar: Predikat. Juga marfu. Contoh: Al-kitab jadid = jadid adalah khobar (baru).",
"Syarat: Mubtada biasanya marifat (pakai al- / nama), Khobar biasanya nakirah. Contoh: Hadza kitab = Hadza mubtada, kitab khobar.",
"Khobar Mufrad: 1 kata. Contoh: Allahu Akbar.",
"Khobar Jumlah: Berupa kalimat. Contoh: Muhammad abuhu alim.",
"Khobar Syibhu Jumlah: Berupa jar + majrur / zharf. Contoh: Al-kitab ala at-thawilah.",
"TRIK: Cari dulu mubtada (siapa/apanya), baru khobar (bagaimana/di mana/apa). Kalau dimulai Isim, pasti Jumlah Ismiyyah."
])
+B("Bab 3: Dhomir — Komplit",[
"Dhomir: Kata ganti. Menggantikan Isim biar ga diulang-ulang.",
"Munfashil: Berdiri sendiri: ana=saya, nahnu=kami, anta=kamu (lk), anti=kamu (pr), antuma=kalian berdua, antum=kalian (lk), antunna=kalian (pr), huwa=dia (lk), hiya=dia (pr), huma=mereka berdua, hum=mereka (lk), hunna=mereka (pr).",
"Muttashil: Nempel di akhir. Contoh: kitabi (bukuku), kitabaka (bukumu), kitabahu (bukunya).",
"Mustatir: Tersembunyi. Contoh: aqrau (saya membaca) - ana tersembunyi di dalam fiil.",
"Contoh: Ana tholib (Saya pelajar). Huwa muallim (Dia guru lk). Hiya muallimah (Dia guru pr). Nahnu muslimun (Kami muslim).",
"Hafalan: Ana-Anta-Anti-Huwa-Hiya-Nahnu = Saya-Kamu lk-Kamu pr-Dia lk-Dia pr-Kami. 6 yang paling sering keluar."
])
+B("Bab 4: Madhi & Mudhori — Komplit",[
"Madhi: Lampau, sudah terjadi. Pola: faala. Contoh: kataba (telah menulis), qaraa, dzahaba. Ciri: harakat akhir fathah untuk huwa.",
"Tashrif Madhi: huwa kataba, hiya katabat, anta katabta, ana katabtu, nahnu katabna, hum katabu, hunna katabna.",
"Mudhori: Sekarang/akan. Ciri: ada huruf mudhoroah di depan: alif / nun / ya / ta (anaitu). Contoh: yaktubu.",
"Tashrif Mudhori: huwa yaktubu, hiya taktubu, anta taktubu, ana aktubu, nahnu naktubu, hum yaktubun, hunna yaktubna.",
"Amr: Perintah. Contoh: uktub (tulislah!), iqra (bacalah!), idzhab (pergilah!).",
"Nahyi: Larangan, pakai la + Mudhori. Contoh: la taktub (jangan menulis!).",
"TRIK: Madhi=sudah. Mudhori=ada alif nun ya ta di depan. Amr=perintah. Nahyi=la + Mudhori."
])
+B("Bab 5: Angka & Waktu — Komplit",[
"Angka 1-10: 1 wahid, 2 itsnan, 3 tsalatsah, 4 arbah, 5 khomsah, 6 sittah, 7 sabah, 8 tsamaniyah, 9 tisah, 10 asyroh.",
"Angka 11-20: 11 ahada asyar, 12 itsna asyar, 13 tsalatsah asyar, 14 arbah asyar, 15 khomsah asyar, 20 isyrun.",
"Puluhan: 20 isyrun, 30 tsalatsun, 40 arbahun, 50 khomsun, 60 sittun, 70 sabun, 80 tsamanun, 90 tisun, 100 miah.",
"Hari: Ahad (Ahad), Itsnain (Senin), Tsulatsa (Selasa), Arbaa (Rabu), Khomis (Kamis), Jumuah (Jumat), Sabt (Sabtu).",
"Waktu: Shobahan (pagi), Naharon (siang), Lailan (malam), Al-yaum (hari ini), Ghodan (besok), Ams (kemarin).",
"Kata Tanya: Man (siapa), Madza (apa), Aina (di mana), Mata (kapan), Limadza (mengapa), Kaifa (bagaimana), Kam (berapa).",
"TRIK: Angka 1-2 mengikuti mudzakkar/muannats. Angka 3-10 kebalikannya: bendanya mudzakkar, angkanya muannats (pakai tah)."
])},
pai:{t:"☪️ BUPENA PAI",c:"6 Bab • Komplit",w:"#2e7d32",isi:
B("Bab 1: Iman — Komplit",[
"Rukun Iman: 6: 1) Allah, 2) Malaikat, 3) Kitab, 4) Rasul, 5) Hari Akhir, 6) Qadha & Qadar. Iman = percaya di hati, diucapkan lisan, diamalkan perbuatan.",
"Iman kepada Allah: Percaya Allah ada, Esa, tidak ada sekutu, Maha Sempurna, punya Asmaul Husna. Bukti: alam teratur, Al-Quran.",
"Iman kepada Malaikat: Dicipta dari cahaya, taat, tidak makan/minum, tidak berjenis kelamin. 10 wajib: Jibril (wahyu), Mikail (rezeki/hujan), Israfil (sangkakala), Izrail (cabut nyawa), Munkar-Nakir (tanya kubur), Raqib-Atid (catat amal), Malik (neraka), Ridwan (surga).",
"Qadha & Qadar: Qadha=ketetapan Allah. Qadar=perwujudan ketetapan. Ada yang tidak bisa diubah (jenis kelamin, ajal) dan yang bisa diusahakan (rezeki, ilmu) lewat ikhtiar + doa + tawakal.",
"TRIK: Rukun Iman 6, Rukun Islam 5. Jangan ketuker."
])
+B("Bab 2: Kitab & Rasul — Komplit",[
"Kitab: Taurat (Musa), Zabur (Daud), Injil (Isa), Al-Quran (Muhammad). Al-Quran penyempurna & penjaga kitab sebelumnya, dijamin keasliannya.",
"Ulul Azmi: 5 yang ketabahan luar biasa: Nuh, Ibrahim, Musa, Isa, Muhammad SAW.",
"Sifat Rasul: Shiddiq (jujur), Amanah (dapat dipercaya), Tabligh (menyampaikan), Fathanah (cerdas). Lawannya: Kadzib, Khianat, Kitman, Baladah.",
"Nabi vs Rasul: Nabi terima wahyu untuk dirinya, Rasul terima wahyu untuk disampaikan ke umat. Semua Rasul pasti Nabi, tidak semua Nabi adalah Rasul. Nabi 124.000, Rasul 313, wajib diketahui 25."
])
+B("Bab 3: Hari Akhir — Komplit",[
"Hari Akhir: Kiamat Sugra (kecil: kematian, bencana) & Kubra (besar: hancur semesta). Tanda: Dajjal, Yajuj Majuj, turunnya Isa, terbit matahari dari barat.",
"Barzakh: Alam kubur, antara dunia & akhirat. Ada nikmat/azab kubur, ditanya Munkar-Nakir.",
"Hisab & Jaza: Yaumul Hisab: perhitungan amal, ditimbang di Mizan. Yaumul Jaza: pembalasan (surga/neraka). Syafaat: pertolongan Nabi Muhammad.",
"Hikmah: Sadar hidup sementara, semangat beramal, takut dosa, sabar menghadapi musibah."
])
+B("Bab 4: Akhlak — Komplit",[
"Terpuji: Jujur, amanah, sabar, syukur, tawadhu (rendah hati), pemaaf, tolong-menolong, hormat orang tua & guru, disiplin.",
"Tercela: Bohong, sombong (takabur), riya (pamer), hasad (iri), ghibah (gosip), namimah (adu domba), kikir, boros, durhaka.",
"Kepada Allah: Iman, ibadah, syukur, tawakal, ikhlas.",
"Kepada Orang Tua: Birrul walidain (berbakti), tidak membentak, mendoakan, membantu. Ridha Allah tergantung ridha orang tua.",
"Kepada Sesama: Jujur, tolong-menolong, tidak menyakiti, menghormati perbedaan."
])
+B("Bab 5: Shalat & Puasa — Komplit",[
"Shalat: Subuh 2, Dzuhur 4, Ashar 4, Maghrib 3, Isya 4. Total 17 rakaat. Syarat: Islam, baligh, berakal, suci, tutup aurat, menghadap kiblat, masuk waktu, niat. Rukun: niat, takbiratul ihram, berdiri, baca Al-Fatihah, ruku, sujud, duduk, tahiyat, salam, tertib. Batal: hadas, najis, bicara sengaja, tertawa, makan/minum.",
"Puasa: Wajib Ramadhan, sunnah Senin-Kamis, Ayyamul Bidh, Arafah, Syawal. Batal: makan/minum sengaja, muntah sengaja, haid/nifas, murtad, berhubungan siang hari. Hikmah: takwa, empati, sehat, disiplin.",
"Zakat: Fitrah (akhir Ramadhan, 2,5 kg makanan pokok) & Mal (harta sudah nisab & haul 1 tahun, 2,5 persen). Penerima: 8 asnaf (fakir, miskin, amil, muallaf, riqab, gharimin, fisabilillah, ibnu sabil).",
"Haji: Rukun Islam ke-5, wajib bagi yang mampu. Rukun: ihram, wukuf di Arafah, thawaf, sai, tahallul, tertib."
])
+B("Bab 6: Sejarah Islam — Komplit",[
"Sejarah: Lahir Nabi 571 M (Tahun Gajah), Wahyu pertama 610 M di Gua Hira (Al-Alaq 1-5), Hijrah 622 M (awal Hijriah), Wafat 632 M.",
"Khulafaur Rasyidin: Abu Bakar (632-634, perangi murtad, kumpulkan Al-Quran), Umar (634-644, perluasan besar, kalender Hijriah), Utsman (644-656, mushaf resmi), Ali (656-661).",
"Peradaban: Umayyah (Damaskus), Abbasiyah (Baghdad, zaman keemasan ilmu), Ayyubiyah (Shalahuddin), Utsmaniyah (Turki). Ilmuwan: Al-Khawarizmi (aljabar), Ibnu Sina (kedokteran), Al-Ghazali.",
"TRIK: 571 lahir, 610 wahyu, 622 hijrah, 632 wafat."
])},
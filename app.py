from flask import Flask, render_template, request

app = Flask(__name__)

# =========================
# HALAMAN UTAMA
# =========================
@app.route('/', methods=['GET', 'POST'])
def home():
    if request.method == 'POST':
        nama = request.form.get('nama')
        email = request.form.get('email')
        pesan = request.form.get('pesan')
        print(f"Pesan dari {nama} ({email}): {pesan}")
        return render_template('index.html', message="Pesan kamu sudah terkirim!")
    return render_template('index.html', page_title="Home")


# =========================
# HALAMAN ABOUT
# =========================
@app.route('/about')
def about():
    return render_template('about.html', page_title="About Us")


# =========================
# HALAMAN KATEGORI
# =========================
@app.route('/men')
def men():
    return render_template('index.html', page_title="Men Section")

@app.route('/women')
def women():
    return render_template('index.html', page_title="Women Section")

@app.route('/kids')
def kids():
    return render_template('index.html', page_title="Kids Section")


# =========================
# HALAMAN COLLECTION
# =========================
@app.route('/casual')
def casual():
    return render_template('casual.html', page_title="Casual Collection")

@app.route('/loafers')
def loafers():
    return render_template('loafers.html', page_title="Loafers Collection")

@app.route('/running')
def running():
    return render_template('running.html', page_title="Running Collection")


# =========================
# HALAMAN CONTACT
# =========================
@app.route('/contact', methods=['GET', 'POST'])
def contact():
    if request.method == 'POST':
        nama = request.form.get('nama')
        email = request.form.get('email')
        pesan = request.form.get('pesan')
        print(f"Pesan dari {nama} ({email}): {pesan}")
        return render_template('index.html', message="Terima kasih! Pesanmu sudah terkirim.")
    return render_template('index.html', page_title="Contact")

# =========================
# HALAMAN DETAIL PRODUK
# =========================
@app.route('/product/ultraboost')
def product_ultraboost():
    return render_template('ultraboost.html')

@app.route('/product/pegasus')
def product_pegasus():
    return render_template('pegasus.html')

@app.route('/product/puma-nitro')
def product_puma_nitro():
    return render_template('puma_nitro.html')

@app.route('/product/troy')
def product_troy():
    return render_template('troy.html')

@app.route('/product/payless')
def product_payless():
    return render_template('payless.html')

@app.route('/product/cavallero')
def product_cavallero():
    return render_template('cavallero.html')

@app.route('/product/speedcat')
def product_speedcat():
    return render_template('speedcat.html')

@app.route('/product/nike-air')
def product_nike_air():
    return render_template('nike_air.html')

@app.route('/product/adidas-tee')
def product_adidas_tee():
    return render_template('adidas_tee.html')



# =========================
# JALANKAN SERVER
# =========================
if __name__ == '__main__':
    app.run(debug=True)

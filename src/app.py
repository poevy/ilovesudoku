from flask import Flask, request, jsonify, render_template

app = Flask(__name__)

@app.route('/')
def index():
    return render_template('index.html')

@app.route('/api/verify', methods=['POST'])
def verify():
    data = request.get_json()

    if not data:
        return jsonify({"message": "Invalid request"}), 400

    board = data.get('board', [])
    if not isinstance(board, list) or len(board) != 2401:
        return jsonify({"message": "Board has to be an array of 2401 cells."}), 400

    if data.get('win') is True:
        return jsonify({"message": "PETIR{i_love_sudoku_tapi_minesweeper_seru_juga_si_pengen_ngoding_minesweeper_co-op}"}), 200
    
    return jsonify({"message": "Incorrect Solution!"}), 400

if __name__ == '__main__':
    app.run(host='0.0.0.0', port=5000)
from flask import Flask, request, jsonify

app = Flask(__name__)

@app.route('/optimize-route', methods=['POST'])
def optimize():
    data = request.json
    locations = data["locations"]

    optimized = sorted(locations)  # placeholder logic

    return jsonify({"optimized_route": optimized})

if __name__ == "__main__":
    app.run(port=5000)

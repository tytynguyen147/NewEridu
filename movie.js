let selectedCinema = "";
let selectedTime = "";
let selectedDate = "";
let selectedSeats = [];
const seatPrice = 75000; // Giá mỗi ghế

// chọn rạp
function selectCinema(btn) {
    document.querySelectorAll(".Locations button")
        .forEach(b => b.classList.remove("active"));

    btn.classList.add("active");
    selectedCinema = btn.innerText;
}

// chọn giờ
function selectTime(btn) {
    document.querySelectorAll(".times button")
        .forEach(b => b.classList.remove("active"));

    btn.classList.add("active");
    selectedTime = btn.innerText;
}
// chọn ngày
function selectDate(btn) {
    document.querySelectorAll(".dates button")
        .forEach(b => b.classList.remove("active"));
    btn.classList.add("active");
    selectedDate = btn.innerText;
}
//chọn ghế
function toggleSeat(btn) {
    const seat = btn.innerText;

    if (btn.classList.contains("selected")) {
        btn.classList.remove("selected");
        selectedSeats = selectedSeats.filter(s => s !== seat);
    } else {
        btn.classList.add("selected");
        selectedSeats.push(seat);
    }

    updatePrice();
}
// cập nhật giá
function updatePrice() {
    const total = selectedSeats.length * seatPrice;

    document.getElementById("seatList").innerText =
        selectedSeats.length > 0 ? selectedSeats.join(", ") : "Chưa chọn";

    document.getElementById("totalPrice").innerText =
        total.toLocaleString("vi-VN");
}

// đặt vé
function bookTicket() {
    const movie = document.getElementById("movieTitle").innerText;

    if (!selectedCinema) {
        alert("Vui lòng chọn rạp!");
        return;
    }

    if (!selectedTime) {
        alert("Vui lòng chọn giờ chiếu!");
        return;
    }

    document.getElementById("iMovie").innerText = movie;
    document.getElementById("iCinema").innerText = selectedCinema;
    document.getElementById("iTime").innerText = selectedTime;
    document.getElementById("iDate").innerText = selectedDate;
    document.getElementById("iSeats").innerText =
        selectedSeats.length > 0 ? selectedSeats.join(", ") : "Chưa chọn";
    document.getElementById("iTotal").innerText =
        (selectedSeats.length * seatPrice).toLocaleString("vi-VN");
    document.getElementById("success").classList.remove("hidden");
}
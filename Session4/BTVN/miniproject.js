let pass;
let account;
let count = 0;
let tongsolannhap = 3;
let choice;
do{
    account = prompt(`Tài khoản của bạn`).trim();
    if(account === "admin"){
        pass = prompt(`Nhập mật khẩu của bạn`); 
        if(pass  == "12345"){
            alert(`Đăng nhập tài khoản thành công`);
            do {
    choice = parseInt(prompt(`
Chọn 1 trong các chức năng sau:
1. Phân loại mã số sách (Chẵn / Lẻ)
2. Thiết kế bản đồ kho sách
3. Dự toán phí bảo trì sách
4. Tìm mã số sách may mắn
5. Thoát
`));

    if (isNaN(choice) || choice < 1 || choice > 5) {
        alert("Vui lòng chọn đúng chức năng!");
        continue;
    }

    switch (choice) {
        case 1: {
            let total = 0;
            let even = 0;
            let odd = 0;

            while (true) {
                let num = parseInt(prompt("Nhập mã số sách (nhập 0 để dừng):"));
                if (num === 0) break;
                if (isNaN(num)) continue;

                total++;
                if (num % 2 === 0) even++;
                else odd++;
            }
            console.log("Tổng số mã sách:", total);
            console.log("Số sách khoa học (chẵn):", even);
            console.log("Số sách nghệ thuật (lẻ):", odd);
            break;
        }
        case 2: {
            let rows = parseInt(prompt("Nhập số hàng:"));
            let cols = parseInt(prompt("Nhập số cột:"));

            for (let i = 1; i <= rows; i++) {
                let line = "";
                for (let j = 1; j <= cols; j++) {
                    if (i === j) {
                        line += `[${i}-${j} Kệ ưu tiên] `;
                    } else {
                        line += `[${i}-${j}] `;
                    }
                }
                console.log(line);
            }
            break;
        }
        case 3: {
            let soSach = parseInt(prompt("Nhập số lượng sách:"));
            let phi = parseFloat(prompt("Nhập phí bảo trì 1 cuốn:"));
            let nam = parseInt(prompt("Nhập số năm dự toán:"));

            for (let i = 1; i <= nam; i++) {
                let tongPhi = soSach * phi;
                console.log(`Năm ${i}: ${tongPhi.toFixed(0)} VNĐ`);
                phi *= 1.1;
            }
            break;
        }
        case 4: {
            let N = parseInt(prompt("Nhập N:"));
            let countLucky = 0;
            let result = "";

            for (let i = 1; i <= N; i++) {
                if (i % 3 === 0 && i % 5 !== 0) {
                    result += i + " ";
                    countLucky++;
                }
            }

            console.log("Các mã sách may mắn:", result);
            console.log("Tổng số mã may mắn:", countLucky);
            break;
        }
        case 5:
            alert("Hệ thống đang đăng xuất...");
            break;
        
        default:
        alert("Chức năng không tồn tại, vui lòng chọn lại!");
        break;
    }

} while (choice !== 5);

        }else{
            count++;
    if(count === tongsolannhap){
        alert(`Tài khoản của bạn đã bị khóa do nhập quá 3 lần`);
        break;
    }    
        alert(`Nhập sai pass vui lòng nhập lại bạn còn ${tongsolannhap - count}`);
    }    
    }else{
    count++;
    if(count === tongsolannhap){
        alert(`Tài khoản của bạn đã bị khóa do nhập quá 3 lần`);
        break;
    }    
    alert(`Nhập sai tên tài khoản vui lòng nhập lại bạn còn ${tongsolannhap - count}`);
}

}while(count < tongsolannhap);

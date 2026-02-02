let n = parseInt(prompt(`Nhập vào một số nguyên n`).trim());
if(n % 2 === 0){
    console.log(`Số ${n} là số chẵn`);
}else{
    console.log(`Số ${n} là số lẻ`);
}
if(n > 0){
    console.log(`Số ${n} là số dương`);
    for (let i = 1; i <= n; i++) {
    console.log(`Các số từ 1 - ${n} là ${i}`);
}
}else if (n === 0){
    console.log(`Số ${n} là số 0`);
    console.log(`Giá trị ${n} không hợp lệ để tạo dãy số`);
    
}else{
    console.log(`Số ${n} là số âm`);
    console.log(`Giá trị ${n} không hợp lệ để tạo dãy số`);
}



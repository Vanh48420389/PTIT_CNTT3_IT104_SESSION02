function typeConsole(type = "log") {
    if (typeof console[type] == "function") {
        console[type](`Đây là type console: ${type}`);
    
    }else{
        console.log(`Type console "${type}" không hợp lệ, sử dụng type "log" mặc định.`);
        console.log(`Đây là type console: ${type}`);
    }
}

let log = typeConsole("log");
let warn = typeConsole("warn");
let error = typeConsole("error");
let log2 = typeConsole();

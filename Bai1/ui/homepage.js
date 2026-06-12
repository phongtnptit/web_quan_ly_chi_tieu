let transections = [];
function addexpensedaily() {
    let date = document.getElementById("date").value;
    let expenseType = document.getElementById("expenseType").value;
    let money = Number(document.getElementById("money").value);
    let type = document.getElementById("type").value;
    let tablebody2 = document.getElementById("tablebody2");

    if (date === "" || expenseType === "" || money === "" || type === "") {
        alert("Vui lòng điền đầy đủ thông tin!");
        return;
    } else {
        if (expenseType === "Chi tiêu") {
            money = -Math.abs(money); 
        } else {
            money = Math.abs(money);
        }
    }
    
    let transection = {
        date: date,
        expenseType: expenseType,
        money: money,
        type: type
    };
    transections.push(transection);

    rendertable2();
    document.getElementById("money").value = "";

}

function rendertable2() {
    let tablebody2 = document.getElementById("tablebody2");
    tablebody2.innerHTML = "";
    transections.forEach((item,index) => {
        let row = tablebody2.insertRow();
        
        let cell1 = row.insertCell(0);
        let cell2 = row.insertCell(1);
        let cell3 = row.insertCell(2);
        let cell4 = row.insertCell(3);
        
        cell1.innerHTML = item.date;
        cell2.innerHTML = item.expenseType;
        cell3.innerHTML = item.money.toLocaleString('vi-VN') + " VND";
        cell4.innerHTML = item.type;

        let cellAction = row.insertCell(4);
        let deleteButton = document.createElement("button");
        deleteButton.innerHTML = "Xóa";
        deleteButton.onclick = function() {
            transections.splice(index, 1);
            rendertable2();
        };
        cellAction.appendChild(deleteButton);
    });
}

function addexpensemonthly() {
    let dailysummary = {};
    transections.forEach(item => {
        if(!dailysummary[item.date]) {
            dailysummary[item.date] = 0;
        } 
        dailysummary[item.date] += item.money;
        
    });
    

    let tablebody3 = document.getElementById("tablebody3");
    tablebody3.innerHTML = "";

    for (let date in dailysummary) {
        let row = tablebody3.insertRow();   
        let cell1 = row.insertCell(0);
        let cell2 = row.insertCell(1);
        cell1.innerHTML = date;
        cell2.innerHTML = dailysummary[date].toLocaleString('vi-VN') + " VND";
    }
}
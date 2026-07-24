let classes = {

    "9th Boys":[
    "Ali Ahmad Farid","Naveed Latif","Adil Badshah","Muhammad Aliyan","Hasnain Ahmad",
    "Rayan","Muhammad Junaid","Muhammad Faiz","Mahad","Muhammad Aryan Adnan",
    "Muhammad Hashir","Ahmad Bari","Rao Ahsan","Muhammad Moeed","Muhammad Umar Rabbani",
    "Muhammad Hamdan","Aryan Usman","Hamad","Noor Murtaza","Muhammad Abdullah Falak",
    "Muhammad Talah","Ikrash","Muhammad Suleman Zia","Muhammad Sohaib","Muhammad Awwab",
    "Muhammad Muslim Khan","Muhammad Ibrahim","Muhammad Shahriyar","Muhammad Mustajab Hasan","Muhammad Umar Farooq"
    ],

    "9th Girls":[
    "Maha Maryam","Abeera Saqib","Meerab Adnan","Aiza Usman","Amna",
    "Mishal Muzammil","Arooj Fatima","Hafsa Malik","Zainab Ali","Abeera Adnan",
    "Sadia Noor","Hadia Anam","Ayesha Yusuf","Zahra Batul","Aimal Midha",
    "Tahreem Fatima","Zahra Bilal","Mahaddam Zainab","Amna Usman","Yashfa Latif","Zainab Iman"
    ],

    "10th Boys":[
    "Abdullah Maaz","Abdul Sattar","M Ayyan Nasir","Mahad","M Hassan",
    "Haider Ali","Shahzain","Muhammad","Hassnain Abbas","Zain Ali",
    "M Ahmad Shahzad","M Hermain Shahid","Noor Ul Hassan","Faizan Murtaza","M Umair",
    "M Saad","Momin Ali Zahid","Saif Ur Rehman","M Talha","M Hassan Abbas",
    "M Ali","M Junaid Latif","M Sudais Niazi","Ahmad Rana","Papu Khan",
    "Faizan Asmat","Husni Farooq","Haseeb Yousuf","M Farhan Ashraf","Usman",
    "M Ahmad Hameed","M Bilal","Abdullah","Ayan Ahmad"
    ],

    "10th Girls":[
    "Afira Hassan","Afshan","Aiman Fatima","Alishba Shahzad","Aliza",
    "Amna Abbas","Amna Ismail","Aqsa Gulzar","Areesha Hidayat","Arfa Khalil",
    "Ariba","Asia Bibi","Ayesha Husnain","Ayesha Naeem","Ayesha Zia",
    "Briha","Eman Fatima","Farheen Fatima","Fatima Abbas","Fiza Ijaz",
    "Fiza Noor","Iram Hafeez","Maham Zhra","Mahanil Fatima","Mahnoor",
    "Mubashira Ijaz","Naeema Khan","Nimra Farid","Noor","Noor Ul Ain Naeem",
    "Rehma Riaz","Rida Almas","Rizwana Batool","Romaisa Asghar","Sabiha Fatima",
    "Salma Riaz","Samia Bibi","Sanjeeda","Shabana Mehboob","Tooba Sajid",
    "Umaema","Waniza Siddique","Wareesha Rauf","Zainab Noor","Zainab Saeed",
    "Zainab Zahra","Zarmina","Zeenat Mohsin","Zunaira Yusuf"
    ]

};

// Pre-loaded ONLY latest test (2026-07-17) for 10th Girls
let defaultClassData = {
    "10th Girls": {
        tests: [
            { name: "Ch 12", date: "2026-07-17", tm: "10" }
        ],
        students: [
            { name: "Afira Hassan", marks: ["8.5"] },
            { name: "Afshan", marks: ["A"] },
            { name: "Aiman Fatima", marks: ["04"] },
            { name: "Alishba Shahzad", marks: ["08"] },
            { name: "Aliza", marks: ["05"] },
            { name: "Amna Abbas", marks: ["8.5"] },
            { name: "Amna Ismail", marks: ["07"] },
            { name: "Aqsa Gulzar", marks: ["08"] },
            { name: "Areesha Hidayat", marks: ["A"] },
            { name: "Arfa Khalil", marks: ["07"] },
            { name: "Ariba", marks: ["07"] },
            { name: "Asia Bibi", marks: ["8.5"] },
            { name: "Ayesha Husnain", marks: ["09"] },
            { name: "Ayesha Naeem", marks: ["2.5"] },
            { name: "Ayesha Zia", marks: ["01"] },
            { name: "Briha", marks: ["07"] },
            { name: "Eman Fatima", marks: ["8.5"] },
            { name: "Farheen Fatima", marks: ["3.5"] },
            { name: "Fatima Abbas", marks: ["9.5"] },
            { name: "Fiza Ijaz", marks: ["8.5"] },
            { name: "Fiza Noor", marks: ["5.5"] },
            { name: "Iram Hafeez", marks: ["00"] },
            { name: "Maham Zhra", marks: ["01"] },
            { name: "Mahanil Fatima", marks: ["7.5"] },
            { name: "Mahnoor", marks: ["7.5"] },
            { name: "Mubashira Ijaz", marks: ["7.5"] },
            { name: "Naeema Khan", marks: ["A"] },
            { name: "Nimra Farid", marks: ["A"] },
            { name: "Noor", marks: ["08"] },
            { name: "Noor Ul Ain Naeem", marks: ["8.5"] },
            { name: "Rehma Riaz", marks: ["05"] },
            { name: "Rida Almas", marks: ["6.5"] },
            { name: "Rizwana Batool", marks: ["05"] },
            { name: "Romaisa Asghar", marks: ["8.5"] },
            { name: "Sabiha Fatima", marks: ["A"] },
            { name: "Salma Riaz", marks: ["9.5"] },
            { name: "Samia Bibi", marks: ["5.5"] },
            { name: "Sanjeeda", marks: ["08"] },
            { name: "Shabana Mehboob", marks: ["04"] },
            { name: "Tooba Sajid", marks: ["1.5"] },
            { name: "Umaema", marks: ["A"] },
            { name: "Waniza Siddique", marks: ["4.5"] },
            { name: "Wareesha Rauf", marks: ["06"] },
            { name: "Zainab Noor", marks: ["A"] },
            { name: "Zainab Saeed", marks: ["09"] },
            { name: "Zainab Zahra", marks: ["A"] },
            { name: "Zarmina", marks: ["05"] },
            { name: "Zeenat Mohsin", marks: ["00"] },
            { name: "Zunaira Yusuf", marks: ["4.5"] }
        ]
    }
};

let students = [];
let tests = [];
let currentClass = "";

const area = document.getElementById("area");
const emptyState = document.getElementById("emptyState");
const pdfClassEl = document.getElementById("pdfClass");
const classSelect = document.getElementById("classSelect");
const head = document.getElementById("head");
const body = document.getElementById("body");
const modalOverlay = document.getElementById("modalOverlay");
const modalBox = document.getElementById("modalBox");
const toastEl = document.getElementById("toast");


// ===================== TOAST =====================
function toast(msg){
    toastEl.textContent = msg;
    toastEl.classList.add("show");
    clearTimeout(toastEl._t);
    toastEl._t = setTimeout(() => toastEl.classList.remove("show"), 2200);
}


// ===================== MODAL HELPERS =====================
function showModal(html){
    modalBox.innerHTML = html;
    modalOverlay.classList.remove("hidden");
    let firstInput = modalBox.querySelector("input");
    if(firstInput) setTimeout(() => firstInput.focus(), 50);
}

function hideModal(){
    modalOverlay.classList.add("hidden");
    modalBox.innerHTML = "";
}

document.addEventListener("keydown", (e) => {
    if(e.key === "Escape") hideModal();
});


// ===================== DISPLAY NAME (prefix hiding for Boys classes only) =====================
function getDisplayName(name, cls){
    if(cls !== "9th Boys" && cls !== "10th Boys") return name;

    let trimmed = (name || "").trim();

    if(trimmed === "Muhammad") return trimmed;

    let match;

    if(match = trimmed.match(/^Muhammad\s+(.+)$/i)){
        return match[1].trim();
    }

    if(match = trimmed.match(/^M\.\s*(.+)$/)){
        return match[1].trim();
    }

    if(match = trimmed.match(/^M\s+(.+)$/)){
        return match[1].trim();
    }

    return trimmed;
}


// ===================== EXPORT NAME (Expands M. or M to Muhammad for PDF/PNG) =====================
function getExportName(name){
    let trimmed = (name || "").trim();

    if(/^M\.\s*/i.test(trimmed)){
        return trimmed.replace(/^M\.\s*/i, "Muhammad ");
    }
    if(/^M\s+/i.test(trimmed)){
        return trimmed.replace(/^M\s+/i, "Muhammad ");
    }

    return trimmed;
}


// ===================== LOAD CLASS =====================
function loadClass(){
    currentClass = classSelect.value;
    if(!currentClass){
        area.style.display = "none";
        emptyState.style.display = "block";
        pdfClassEl.textContent = "";
        return;
    }

    let saved = localStorage.getItem(currentClass);

    if(saved){
        let data = JSON.parse(saved);
        students = data.students;
        tests = data.tests;
        sortStudents();
    } else if(defaultClassData[currentClass]) {
        students = JSON.parse(JSON.stringify(defaultClassData[currentClass].students));
        tests = JSON.parse(JSON.stringify(defaultClassData[currentClass].tests));
        sortStudents();
        saveData();
    } else {
        students = classes[currentClass].map(n => ({ name: n, marks: [] }));
        tests = [];
        sortStudents();
    }

    emptyState.style.display = "none";
    area.style.display = "block";
    pdfClassEl.textContent = currentClass;
    render();
}


// ===================== SORT STUDENTS BY DISPLAYED NAME =====================
function sortStudents(){
    students.sort((a, b) => {
        let nameA = getDisplayName(a.name, currentClass);
        let nameB = getDisplayName(b.name, currentClass);
        return nameA.localeCompare(nameB);
    });
}


// ===================== ADD TEST =====================
function addTest(){
    showModal(`
        <h3>Add New Test</h3>
        <label for="mTestName">Test Name</label>
        <input id="mTestName" type="text" placeholder="e.g. Chapter 5 Quiz">
        <label for="mTestDate">Date</label>
        <input id="mTestDate" type="date">
        <label for="mTestTM">Total Marks</label>
        <input id="mTestTM" type="number" min="1" placeholder="e.g. 20">
        <div class="modal-actions">
            <button class="btn btn-outline" onclick="hideModal()">Cancel</button>
            <button class="btn btn-primary" onclick="confirmAddTest()">Add Test</button>
        </div>
    `);
}

function confirmAddTest(){
    let name = document.getElementById("mTestName").value.trim();
    let date = document.getElementById("mTestDate").value;
    let tm = document.getElementById("mTestTM").value;

    if(!name){
        toast("Please enter a test name.");
        return;
    }

    tests.push({ name, date, tm });
    students.forEach(s => s.marks.push("A"));

    saveData();
    hideModal();
    render();
    toast("Test added.");
}


// ===================== ADD STUDENT =====================
function addStudent(){
    showModal(`
        <h3>Add New Student</h3>
        <label for="mStudentName">Student Name</label>
        <input id="mStudentName" type="text" placeholder="Full name">
        <div class="modal-actions">
            <button class="btn btn-outline" onclick="hideModal()">Cancel</button>
            <button class="btn btn-primary" onclick="confirmAddStudent()">Add Student</button>
        </div>
    `);
}

function confirmAddStudent(){
    let name = document.getElementById("mStudentName").value.trim();
    if(!name){
        toast("Please enter a student name.");
        return;
    }
    students.push({ name, marks: tests.map(() => "A") });
    sortStudents();
    saveData();
    hideModal();
    render();
    toast("Student added.");
}


// ===================== DELETE =====================
function deleteStudent(i){
    let name = students[i].name;
    showModal(`
        <h3>Remove Student?</h3>
        <p class="warn">This will permanently remove <strong>${name}</strong> and all their marks from this class.</p>
        <div class="modal-actions">
            <button class="btn btn-outline" onclick="hideModal()">Cancel</button>
            <button class="btn btn-primary" style="background:linear-gradient(135deg,#DC2626,#B91C1C)" onclick="confirmDeleteStudent(${i})">Remove</button>
        </div>
    `);
}

function confirmDeleteStudent(i){
    students.splice(i, 1);
    sortStudents();
    saveData();
    hideModal();
    render();
    toast("Student removed.");
}

function deleteTest(i){
    let name = tests[i].name;
    showModal(`
        <h3>Remove Test?</h3>
        <p class="warn">This will permanently remove <strong>${name}</strong> and every student's marks for it.</p>
        <div class="modal-actions">
            <button class="btn btn-outline" onclick="hideModal()">Cancel</button>
            <button class="btn btn-primary" style="background:linear-gradient(135deg,#DC2626,#B91C1C)" onclick="confirmDeleteTest(${i})">Remove</button>
        </div>
    `);
}

function confirmDeleteTest(i){
    tests.splice(i, 1);
    students.forEach(s => s.marks.splice(i, 1));
    saveData();
    hideModal();
    render();
    toast("Test removed.");
}


// ===================== RENDER =====================
function render(){
    head.innerHTML = "<th>Sr#</th><th>Student Name</th>";

    tests.forEach((t, i) => {
        head.innerHTML += `
        <th>
        ${t.name}<br>
        Date : ${t.date}<br>
        T.M = ${t.tm}<br>
        <button class="delete" onclick="deleteTest(${i})">Delete</button>
        </th>`;
    });

    head.innerHTML += "<th>Action</th>";
    body.innerHTML = "";

    students.forEach((s, i) => {
        let displayName = getDisplayName(s.name, currentClass);
        let row = `<tr><td>${i + 1}</td><td>${displayName}</td>`;

        s.marks.forEach((m, j) => {
            row += `<td>
            <input type="text" inputmode="numeric" value="${m}"
            class="${m=="A" ? 'absent' : ''}"
            onfocus="if(this.value=='A'){this.value='';this.className='';}"
            onclick="if(this.value=='A'){this.value='';this.className='';}"
            oninput="students[${i}].marks[${j}]=this.value;this.className=this.value=='A'?'absent':'';saveData();">
            </td>`;
        });

        row += `<td><button class="delete" onclick="deleteStudent(${i})">Delete</button></td></tr>`;
        body.innerHTML += row;
    });
}


// ===================== SAVE =====================
function saveData(){
    if(!currentClass) return;
    localStorage.setItem(currentClass, JSON.stringify({ students, tests }));
}

function manualSave(){
    saveData();
    toast("Saved.");
}


// ===================== BACKUP / RESTORE =====================
function exportBackup(){
    let backup = {};
    Object.keys(classes).forEach(cls => {
        let saved = localStorage.getItem(cls);
        if(saved) backup[cls] = JSON.parse(saved);
    });

    if(Object.keys(backup).length === 0){
        toast("No saved data yet to back up.");
        return;
    }

    let blob = new Blob([JSON.stringify(backup, null, 2)], { type: "application/json" });
    let url = URL.createObjectURL(blob);
    let link = document.createElement("a");
    let today = new Date().toISOString().slice(0, 10);
    link.href = url;
    link.download = "Physics_Results_Backup_" + today + ".json";
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
    toast("Backup downloaded.");
}

function triggerImport(){
    document.getElementById("importFile").click();
}

function importBackup(event){
    let file = event.target.files[0];
    if(!file) return;

    let reader = new FileReader();
    reader.onload = function(e){
        try{
            let data = JSON.parse(e.target.result);
            let count = 0;
            Object.keys(data).forEach(cls => {
                if(classes[cls]){
                    localStorage.setItem(cls, JSON.stringify(data[cls]));
                    count++;
                }
            });
            toast(count + " class(es) restored. Re-select the class to view.");
            if(currentClass && data[currentClass]) loadClass();
        } catch(err){
            toast("Invalid backup file.");
        }
        event.target.value = "";
    };
    reader.readAsText(file);
}


// ===================== PDF =====================
function downloadPDF(){
    let doc = new jspdf.jsPDF({ orientation: "landscape", unit: "mm", format: "a4" });
    let pageWidth = doc.internal.pageSize.getWidth();

    // ---- Header band ----
    doc.setFillColor(31, 43, 82);
    doc.rect(0, 0, pageWidth, 24, "F");

    doc.setTextColor(255, 255, 255);
    doc.setFontSize(20);
    doc.setFont("helvetica", "bold");
    doc.text("Physics Test Result", pageWidth / 2, 12, { align: "center" });

    doc.setFontSize(12);
    doc.setFont("helvetica", "normal");
    doc.text(currentClass, pageWidth / 2, 19, { align: "center" });

    doc.setTextColor(0, 0, 0);

    let headRow = ["Sr#", "Student Name"];
    tests.forEach(t => {
        headRow.push(t.name + "\nDate: " + t.date + "\nT.M: " + t.tm);
    });

    let rows = students.map((s, i) => [i + 1, getExportName(s.name), ...s.marks]);

    doc.autoTable({
        head: [headRow],
        body: rows,
        startY: 30,
        theme: "grid",
        styles: {
            fontSize: 13,
            cellPadding: 4,
            lineColor: [210, 217, 232],
            lineWidth: 0.25,
            font: "helvetica",
            valign: "middle",
        },
        headStyles: {
            fillColor: [31, 43, 82],
            textColor: 255,
            fontStyle: "bold",
            halign: "center",
            valign: "middle",
            minCellHeight: 20,
            fontSize: 12.5,
            lineColor: [31, 43, 82],
        },
        bodyStyles: {
            halign: "center",
            valign: "middle",
            minCellHeight: 11,
        },
        alternateRowStyles: {
            fillColor: [246, 248, 252],
        },
        columnStyles: {
            0: { halign: "center", cellWidth: 14, fontStyle: "bold", textColor: [91, 101, 122] },
            1: { halign: "left", fontStyle: "bold", cellWidth: 55 }
        },
        didParseCell: function(data){
            if(data.section === "body" && data.cell.raw == "A"){
                data.cell.styles.textColor = [220, 38, 38];
                data.cell.styles.fontStyle = "bold";
            }
        },
        didDrawPage: function(data){
            let str = "Page " + doc.internal.getNumberOfPages();
            doc.setFontSize(9);
            doc.setTextColor(120, 128, 145);
            doc.text(str, pageWidth - 14, doc.internal.pageSize.getHeight() - 8);
        }
    });

    doc.save("Physics Class " + currentClass + " Result.pdf");
}


// ===================== PNG =====================
function downloadPNG(){

    let wrapper = document.createElement("div");
    wrapper.style.background = "white";
    wrapper.style.padding = "20px";
    wrapper.style.width = "800px";
    wrapper.style.fontFamily = "Arial, sans-serif";
    wrapper.style.position = "fixed";
    wrapper.style.top = "-99999px";
    wrapper.style.left = "-99999px";
    document.body.appendChild(wrapper);

    let titleEl = document.createElement("h2");
    titleEl.innerText = "Physics Test Result - " + currentClass;
    titleEl.style.textAlign = "center";
    titleEl.style.color = "#2B3A67";
    titleEl.style.marginBottom = "15px";
    titleEl.style.fontSize = "22px";
    wrapper.appendChild(titleEl);

    let tableClone = document.getElementById("resultTable").cloneNode(true);

    let ths = tableClone.querySelectorAll("thead tr th");
    ths[ths.length - 1].remove();

    tableClone.querySelectorAll("thead button.delete").forEach(btn => btn.remove());

    tableClone.querySelectorAll("tbody tr").forEach((row, idx) => {
        let tds = row.querySelectorAll("td");
        if(students[idx]) tds[1].textContent = getExportName(students[idx].name);
        tds[tds.length - 1].remove();
    });

    tableClone.querySelectorAll("input").forEach(input => {
        let span = document.createElement("span");
        span.innerText = input.value;
        if(input.value == "A"){
            span.style.color = "red";
            span.style.fontWeight = "bold";
        }
        input.parentNode.replaceChild(span, input);
    });

    tableClone.style.width = "100%";
    tableClone.style.borderCollapse = "collapse";
    tableClone.style.fontSize = "14px";
    wrapper.appendChild(tableClone);

    let pageHeightPx = 1122 * 2;

    html2canvas(wrapper, { scale: 2, useCORS: true, scrollY: 0 }).then(canvas => {

        document.body.removeChild(wrapper);

        let totalH = canvas.height;
        let totalW = canvas.width;
        let pages = Math.ceil(totalH / pageHeightPx);

        function downloadPage(i){
            if(i >= pages) return;

            let sliceH = Math.min(pageHeightPx, totalH - i * pageHeightPx);

            let pageCanvas = document.createElement("canvas");
            pageCanvas.width = totalW;
            pageCanvas.height = sliceH;

            let ctx = pageCanvas.getContext("2d");
            ctx.fillStyle = "white";
            ctx.fillRect(0, 0, totalW, sliceH);
            ctx.drawImage(canvas, 0, i * pageHeightPx, totalW, sliceH, 0, 0, totalW, sliceH);

            let link = document.createElement("a");
            link.download = pages > 1
                ? "Physics_Result_Page" + (i + 1) + ".png"
                : "Physics_Result.png";
            link.href = pageCanvas.toDataURL("image/png");
            document.body.appendChild(link);
            link.click();
            document.body.removeChild(link);

            setTimeout(() => downloadPage(i + 1), 500);
        }

        downloadPage(0);

    });
}


// Initial state
emptyState.style.display = "block";
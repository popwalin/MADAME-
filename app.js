let customers = JSON.parse(localStorage.getItem("customers")) || [];
let current = null;
let searchText = "";

/* SAVE */
function save(){
  localStorage.setItem("customers", JSON.stringify(customers));
}

/* LIST */
function showList(){
  current = null;

  let filtered = customers
    .filter(c => c.name.toLowerCase().includes(searchText.toLowerCase()))
    .reverse(); // ล่าสุดขึ้นบน

  let html = `
    <div class="home">

      <div class="brand">
        <img src="icon.png" class="brand-logo">
        <div class="brand-title">MADAME หมาดำ</div>
        <div class="brand-sub">ระบบสะสมแต้มลูกค้า</div>
      </div>

      <div class="add-box">
        <input id="name" placeholder="ชื่อลูกค้า">
        <button class="add big" onclick="addCustomer()">+ เพิ่มลูกค้า</button>
      </div>

      <div class="search-box">
        <input id="search" 
               placeholder="🔍 ค้นหาลูกค้า" 
               oninput="search(this.value)" 
               value="${searchText}"> <!-- ⭐ แสดงค่าล่าสุด -->
      </div>

      <div class="list">
  `;

  filtered.forEach((c)=>{
    let realIndex = customers.indexOf(c);

    html += `
      <div class="card" onclick="openCustomer(${realIndex})">
        <div>
          <b>${c.name}</b><br>
          ⭐ ${c.points}/10
        </div>
        <button class="delete" onclick="deleteCustomer(event, ${realIndex})">
          <span class="x">×</span>
        </button>
      </div>
    `;
  });

  html += `</div></div>`;

  document.getElementById("app").innerHTML = html;

  // ⭐ หลัง render ให้ focus ที่ input และ giữ cursor ไว้
  const searchInput = document.getElementById("search");
  if (searchInput) {
    searchInput.focus();
    searchInput.setSelectionRange(searchInput.value.length, searchInput.value.length);
  }
}

/* SEARCH */
function search(val){
  searchText = val; // เก็บค่าล่าสุด
  showList();        // render list ตาม filter
}

/* ADD */
function addCustomer(){
  let input = document.getElementById("name");
  let name = input.value;

  if(!name) return alert("ใส่ชื่อก่อน");

  customers.push({name,points:0});
  save();

  input.value = ""; // ⭐ เคลียร์ช่อง
  showList();
}

/* DELETE */
function deleteCustomer(i){
  if(!confirm("ลบลูกค้านี้?")) return;
  customers.splice(i,1);
  save();
  showList();
}

/* OPEN */
function openCustomer(i){
  current=i;
  renderCustomer();
}

/* RENDER */
function renderCustomer(){
  let c = customers[current];

  let p = "";
  for(let i=0;i<10;i++){
    p += `<div class="point ${i<c.points?'active':''}"></div>`;
  }

  document.getElementById("app").innerHTML = `
  <div class="card card-detail">  <!-- เพิ่ม card-detail -->

    <div id="capture" class="preview">

      <div class="card-top">
        <img src="icon.png" class="preview-logo">
      </div>

      <div class="customer-name">${c.name}</div>

      <div class="points">${p}</div>

      ${c.points == 10 ? "<div class='success'>🎉 ครบ 10 แต้ม 🎉</div>" : ""}

    </div>

    <!-- ===== ปุ่มทั้งหมดด้านล่าง ===== -->
    <div class="action-row">
      <button class="add" onclick="addPoint()"> + </button>
      <button class="remove" onclick="removePoint()"> - </button>
      <button class="reset" onclick="resetPoint()">Reset</button>
    </div>

    <button class="save" onclick="saveImage()">📸 Save</button>
    <button onclick="showList()">⬅ Back</button>

  </div>
`;
}

/* POINT */
function addPoint(){
  if(customers[current].points<10){
    customers[current].points++;
    save(); renderCustomer();
  }
}
function removePoint(){
  if(customers[current].points>0){
    customers[current].points--;
    save(); renderCustomer();
  }
}
function resetPoint(){
  customers[current].points=0;
  save(); renderCustomer();
}

/* IMAGE */
function saveImage(){
  let el = document.getElementById("capture");

  html2canvas(el, {
    backgroundColor: null,  // โปร่งใส
    useCORS: true
  }).then(c=>{
    let a=document.createElement("a");
    a.href=c.toDataURL("image/png");
    a.download="card.png";
    a.click();
  });
}

/* START */
showList();
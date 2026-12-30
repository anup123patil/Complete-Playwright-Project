import * as XLSX from  'xlsx'

const workbook =  XLSX.readFile('C:\\Users\\DELL\\Desktop\\Data.xlsx')

const sheet = workbook.Sheets[workbook.SheetNames[2]]
const content: any[] = XLSX.utils.sheet_to_json(sheet)
console.log(content)

const totalrows=content.length;
console.log("total number of rows   = "+ totalrows)
for(let rownumber=0; rownumber< totalrows; rownumber++){
const empid = content[rownumber].empid
const name = content[rownumber].name
const gmail = content[rownumber].gmail
const phone = content[rownumber].phone

console.log(empid+" || "+name+" || "+gmail+" || "+phone)
}

// const sheet1 = workbook.Sheets[workbook.SheetNames[1]]
// const content1: any[] = XLSX.utils.sheet_to_json(sheet1)
// console.log(content1)
//================================================================

XLSX.utils.sheet_add_aoa(sheet,[["Suresh it"]],{origin:"H9"})
XLSX.writeFile(workbook,'C:\\Users\\DELL\\Desktop\\Data.xlsx');

console.log("Data written successfully to sheet")
const poll = new Map();

function addOption (option){
  if(option==""){
    return "Option cannot be empty."
  }else if(poll.has(option)){
    return `Option "${option}" already exists.`
  }
  poll.set(option,new Set());
  return `Option "${option}" added to the poll.`;
  
  
}
function vote (option,voterId){
  if(!poll.has(option)){
    return `Option "${option}" does not exist.`;
  }
  let daftarPemilih = poll.get(option);
  if(daftarPemilih.has(voterId)){
    return `Voter ${voterId} has already voted for "${option}".`;
  }
  daftarPemilih.add(voterId)
  return `Voter ${voterId} voted for "${option}".`;
}

addOption("Yoga");
addOption("Agoy");
addOption("YogAgoy");

vote("YogAgoy", "user123");
vote("YogAgoy", "user456");
vote("YogAgoy", "user789");

function displayResults (){
  let teks = "Poll Results:\n";
  for(const hasil of poll.entries()){
    teks += `${hasil[0]}: ${hasil[1].size} votes\n`;
  }
  return teks.trim();
}
console.log(displayResults())
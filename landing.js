let choices;
let ingredients;

for (const combo of COMBOS){
    let choices = "bread="+combo.bread+"&meat="+combo.meat;
    let ingredients;
    for (const extra of combo.extras){
        choices += "&extras="+extra.extras;
    }
}
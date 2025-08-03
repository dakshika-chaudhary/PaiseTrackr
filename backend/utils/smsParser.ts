
type ParsedTransaction = {
  type: 'income' | 'expense';
  amount: number;
  date: Date;
  note: string;
  category: string;
};

export function parseSMS(sms:string):ParsedTransaction | null{
    try{
        sms=sms.toLowerCase();
        const dateMatch = sms.match(/on\s(\d{2}[-/]\d{2}[-/]\d{4})/);
           const isCredit = sms.includes("credited") || sms.includes("received");
    const isDebit = sms.includes("debited") || sms.includes("spent");
        const amountMatch = sms.match(/inr\s?([0-9,]+\.\d{2})/);
        

         if (!amountMatch || !dateMatch || (!isCredit && !isDebit)) {
      return null;
    }

     const amount = parseFloat(amountMatch[1].replace(/,/g, ""));
    const date = new Date(dateMatch[1].replace(/-/g, "/"));

    return{
        type:isCredit?"income":"expense",
         amount,
      date,
      category: isCredit ? "Bank Credit" : "Bank Debit",
      note: "Parsed from SMS",
    };
    }
    catch (err) {
    console.error("Parsing error:", err);
    return null;
  }
}
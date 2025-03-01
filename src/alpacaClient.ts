import Alpaca from "@alpacahq/alpaca-trade-api";
import fs from "fs";



export class AlpacaClient {

    private alpaca: Alpaca;

    constructor() {

        this.alpaca = new Alpaca({
            keyId: process.env.ALPACA_API_KEY!,
            secretKey: process.env.ALPACA_SECRET_KEY!,
            paper: true, // change to false if we wanna do live trading (FUTURE REFERENCE)



    });


    }
}

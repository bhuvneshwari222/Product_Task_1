export enum ProdStatus {
    Inprogress = 'Inprogress',
    Dispatched = 'Dispatched',
    Delivered = 'Delivered'
}

export interface Iproduct {
    prodName: string;
    prodID: string;
    prodStatus: ProdStatus;
}

export interface IproductResp<Iproduct>{
    msg: string,
    data: Iproduct
}
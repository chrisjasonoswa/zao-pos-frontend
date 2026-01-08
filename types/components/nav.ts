import { IoniconName } from "./icon";

export type GeneralNavConfig ={
    group: string;
    routes: RouteNav[];
}

export type StateRoute = {
    key: string;
    name: string;
    params: object;
}
export type RouteNav =  StateRoute & {
    key: string;
    name: string;
    params: object;
    label: string;
    iconName: IoniconName;
}
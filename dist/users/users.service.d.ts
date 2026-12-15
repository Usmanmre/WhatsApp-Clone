import { CreateUserDto } from './dto/create-user.dto';
import { UpdateUserDto } from './dto/update-user.dto';
import { Model } from 'mongoose';
import { User } from './entities/user.entity';
import { Device } from '../devices/entities/device.entity';
import { LoginUserDto } from './dto/login-user.dto';
import { ConnectionRegistry } from 'src/connection/connection.registry';
export declare class UsersService {
    private readonly userModel;
    private readonly deviceModel;
    private readonly connectionRegistry;
    constructor(userModel: Model<User>, deviceModel: Model<Device>, connectionRegistry: ConnectionRegistry);
    create(createUserDto: CreateUserDto): Promise<import("mongoose").Document<unknown, {}, User, {}, {}> & User & {
        _id: import("mongoose").Types.ObjectId;
    } & {
        __v: number;
    }>;
    login(loginUserDto: LoginUserDto): Promise<{
        user: {
            name: string | undefined;
            email: string | undefined;
            password: string | undefined;
            recoveryKey: Object | undefined;
            publicKey: String | undefined;
            avatar: string | undefined;
            _id: import("mongoose").Types.ObjectId;
            __v: number;
            devices: import("mongoose").Document<unknown, {}, Device, {}, {}> & Device & {
                _id: import("mongoose").Types.ObjectId;
            } & {
                __v: number;
            };
        };
    }>;
    findAll(): Promise<{
        online: boolean;
        name: string | undefined;
        email: string | undefined;
        password: string | undefined;
        recoveryKey: import("mongoose").FlattenMaps<{
            constructor: Function;
            toString: () => string;
            toLocaleString: () => string;
            valueOf: () => Object;
            hasOwnProperty: (v: PropertyKey) => boolean;
            isPrototypeOf: (v: Object) => boolean;
            propertyIsEnumerable: (v: PropertyKey) => boolean;
        }> | undefined;
        publicKey: import("mongoose").FlattenMaps<{
            readonly [x: number]: string;
            toString: () => string;
            charAt: (pos: number) => string;
            charCodeAt: (index: number) => number;
            concat: (...strings: string[]) => string;
            indexOf: (searchString: string, position?: number) => number;
            lastIndexOf: (searchString: string, position?: number) => number;
            localeCompare: {
                (that: string): number;
                (that: string, locales?: string | string[], options?: Intl.CollatorOptions): number;
                (that: string, locales?: Intl.LocalesArgument, options?: Intl.CollatorOptions): number;
            };
            match: {
                (regexp: string | RegExp): RegExpMatchArray | null;
                (matcher: {
                    [Symbol.match](string: string): RegExpMatchArray | null;
                }): RegExpMatchArray | null;
            };
            replace: {
                (searchValue: string | RegExp, replaceValue: string): string;
                (searchValue: string | RegExp, replacer: (substring: string, ...args: any[]) => string): string;
                (searchValue: {
                    [Symbol.replace](string: string, replaceValue: string): string;
                }, replaceValue: string): string;
                (searchValue: {
                    [Symbol.replace](string: string, replacer: (substring: string, ...args: any[]) => string): string;
                }, replacer: (substring: string, ...args: any[]) => string): string;
            };
            search: {
                (regexp: string | RegExp): number;
                (searcher: {
                    [Symbol.search](string: string): number;
                }): number;
            };
            slice: (start?: number, end?: number) => string;
            split: {
                (separator: string | RegExp, limit?: number): string[];
                (splitter: {
                    [Symbol.split](string: string, limit?: number): string[];
                }, limit?: number): string[];
            };
            substring: (start: number, end?: number) => string;
            toLowerCase: () => string;
            toLocaleLowerCase: {
                (locales?: string | string[]): string;
                (locales?: Intl.LocalesArgument): string;
            };
            toUpperCase: () => string;
            toLocaleUpperCase: {
                (locales?: string | string[]): string;
                (locales?: Intl.LocalesArgument): string;
            };
            trim: () => string;
            readonly length: number;
            substr: (from: number, length?: number) => string;
            valueOf: () => string;
            codePointAt: (pos: number) => number | undefined;
            includes: (searchString: string, position?: number) => boolean;
            endsWith: (searchString: string, endPosition?: number) => boolean;
            normalize: {
                (form: "NFC" | "NFD" | "NFKC" | "NFKD"): string;
                (form?: string): string;
            };
            repeat: (count: number) => string;
            startsWith: (searchString: string, position?: number) => boolean;
            anchor: (name: string) => string;
            big: () => string;
            blink: () => string;
            bold: () => string;
            fixed: () => string;
            fontcolor: (color: string) => string;
            fontsize: {
                (size: number): string;
                (size: string): string;
            };
            italics: () => string;
            link: (url: string) => string;
            small: () => string;
            strike: () => string;
            sub: () => string;
            sup: () => string;
            padStart: (maxLength: number, fillString?: string) => string;
            padEnd: (maxLength: number, fillString?: string) => string;
            trimEnd: () => string;
            trimStart: () => string;
            trimLeft: () => string;
            trimRight: () => string;
            matchAll: (regexp: RegExp) => RegExpStringIterator<RegExpExecArray>;
            replaceAll: {
                (searchValue: string | RegExp, replaceValue: string): string;
                (searchValue: string | RegExp, replacer: (substring: string, ...args: any[]) => string): string;
            };
            [Symbol.iterator]: () => StringIterator<string>;
            at: (index: number) => string | undefined;
        }> | undefined;
        avatar: string | undefined;
        _id: import("mongoose").Types.ObjectId;
        __v: number;
    }[]>;
    findOne(email: string): Promise<import("mongoose").Document<unknown, {}, User, {}, {}> & User & {
        _id: import("mongoose").Types.ObjectId;
    } & {
        __v: number;
    }>;
    update(id: number, updateUserDto: UpdateUserDto): string;
    remove(id: number): string;
}

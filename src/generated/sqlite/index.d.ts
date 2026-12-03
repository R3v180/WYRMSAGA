
/**
 * Client
**/

import * as runtime from './runtime/library.js';
import $Types = runtime.Types // general types
import $Public = runtime.Types.Public
import $Utils = runtime.Types.Utils
import $Extensions = runtime.Types.Extensions
import $Result = runtime.Types.Result

export type PrismaPromise<T> = $Public.PrismaPromise<T>


/**
 * Model WsUser
 * 
 */
export type WsUser = $Result.DefaultSelection<Prisma.$WsUserPayload>
/**
 * Model WsSession
 * 
 */
export type WsSession = $Result.DefaultSelection<Prisma.$WsSessionPayload>
/**
 * Model WsGhost
 * 
 */
export type WsGhost = $Result.DefaultSelection<Prisma.$WsGhostPayload>
/**
 * Model WsLadder
 * 
 */
export type WsLadder = $Result.DefaultSelection<Prisma.$WsLadderPayload>
/**
 * Model WsCohort
 * 
 */
export type WsCohort = $Result.DefaultSelection<Prisma.$WsCohortPayload>
/**
 * Model WsDaily
 * 
 */
export type WsDaily = $Result.DefaultSelection<Prisma.$WsDailyPayload>
/**
 * Model WsFriendDuel
 * 
 */
export type WsFriendDuel = $Result.DefaultSelection<Prisma.$WsFriendDuelPayload>
/**
 * Model WsCosmetic
 * 
 */
export type WsCosmetic = $Result.DefaultSelection<Prisma.$WsCosmeticPayload>
/**
 * Model WsCardStat
 * 
 */
export type WsCardStat = $Result.DefaultSelection<Prisma.$WsCardStatPayload>

/**
 * ##  Prisma Client ʲˢ
 *
 * Type-safe database client for TypeScript & Node.js
 * @example
 * ```
 * const prisma = new PrismaClient()
 * // Fetch zero or more WsUsers
 * const wsUsers = await prisma.wsUser.findMany()
 * ```
 *
 *
 * Read more in our [docs](https://www.prisma.io/docs/reference/tools-and-interfaces/prisma-client).
 */
export class PrismaClient<
  ClientOptions extends Prisma.PrismaClientOptions = Prisma.PrismaClientOptions,
  const U = 'log' extends keyof ClientOptions ? ClientOptions['log'] extends Array<Prisma.LogLevel | Prisma.LogDefinition> ? Prisma.GetEvents<ClientOptions['log']> : never : never,
  ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs
> {
  [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['other'] }

    /**
   * ##  Prisma Client ʲˢ
   *
   * Type-safe database client for TypeScript & Node.js
   * @example
   * ```
   * const prisma = new PrismaClient()
   * // Fetch zero or more WsUsers
   * const wsUsers = await prisma.wsUser.findMany()
   * ```
   *
   *
   * Read more in our [docs](https://www.prisma.io/docs/reference/tools-and-interfaces/prisma-client).
   */

  constructor(optionsArg ?: Prisma.Subset<ClientOptions, Prisma.PrismaClientOptions>);
  $on<V extends U>(eventType: V, callback: (event: V extends 'query' ? Prisma.QueryEvent : Prisma.LogEvent) => void): PrismaClient;

  /**
   * Connect with the database
   */
  $connect(): $Utils.JsPromise<void>;

  /**
   * Disconnect from the database
   */
  $disconnect(): $Utils.JsPromise<void>;

/**
   * Executes a prepared raw query and returns the number of affected rows.
   * @example
   * ```
   * const result = await prisma.$executeRaw`UPDATE User SET cool = ${true} WHERE email = ${'user@email.com'};`
   * ```
   *
   * Read more in our [docs](https://www.prisma.io/docs/reference/tools-and-interfaces/prisma-client/raw-database-access).
   */
  $executeRaw<T = unknown>(query: TemplateStringsArray | Prisma.Sql, ...values: any[]): Prisma.PrismaPromise<number>;

  /**
   * Executes a raw query and returns the number of affected rows.
   * Susceptible to SQL injections, see documentation.
   * @example
   * ```
   * const result = await prisma.$executeRawUnsafe('UPDATE User SET cool = $1 WHERE email = $2 ;', true, 'user@email.com')
   * ```
   *
   * Read more in our [docs](https://www.prisma.io/docs/reference/tools-and-interfaces/prisma-client/raw-database-access).
   */
  $executeRawUnsafe<T = unknown>(query: string, ...values: any[]): Prisma.PrismaPromise<number>;

  /**
   * Performs a prepared raw query and returns the `SELECT` data.
   * @example
   * ```
   * const result = await prisma.$queryRaw`SELECT * FROM User WHERE id = ${1} OR email = ${'user@email.com'};`
   * ```
   *
   * Read more in our [docs](https://www.prisma.io/docs/reference/tools-and-interfaces/prisma-client/raw-database-access).
   */
  $queryRaw<T = unknown>(query: TemplateStringsArray | Prisma.Sql, ...values: any[]): Prisma.PrismaPromise<T>;

  /**
   * Performs a raw query and returns the `SELECT` data.
   * Susceptible to SQL injections, see documentation.
   * @example
   * ```
   * const result = await prisma.$queryRawUnsafe('SELECT * FROM User WHERE id = $1 OR email = $2;', 1, 'user@email.com')
   * ```
   *
   * Read more in our [docs](https://www.prisma.io/docs/reference/tools-and-interfaces/prisma-client/raw-database-access).
   */
  $queryRawUnsafe<T = unknown>(query: string, ...values: any[]): Prisma.PrismaPromise<T>;


  /**
   * Allows the running of a sequence of read/write operations that are guaranteed to either succeed or fail as a whole.
   * @example
   * ```
   * const [george, bob, alice] = await prisma.$transaction([
   *   prisma.user.create({ data: { name: 'George' } }),
   *   prisma.user.create({ data: { name: 'Bob' } }),
   *   prisma.user.create({ data: { name: 'Alice' } }),
   * ])
   * ```
   * 
   * Read more in our [docs](https://www.prisma.io/docs/concepts/components/prisma-client/transactions).
   */
  $transaction<P extends Prisma.PrismaPromise<any>[]>(arg: [...P], options?: { isolationLevel?: Prisma.TransactionIsolationLevel }): $Utils.JsPromise<runtime.Types.Utils.UnwrapTuple<P>>

  $transaction<R>(fn: (prisma: Omit<PrismaClient, runtime.ITXClientDenyList>) => $Utils.JsPromise<R>, options?: { maxWait?: number, timeout?: number, isolationLevel?: Prisma.TransactionIsolationLevel }): $Utils.JsPromise<R>


  $extends: $Extensions.ExtendsHook<"extends", Prisma.TypeMapCb<ClientOptions>, ExtArgs, $Utils.Call<Prisma.TypeMapCb<ClientOptions>, {
    extArgs: ExtArgs
  }>>

      /**
   * `prisma.wsUser`: Exposes CRUD operations for the **WsUser** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more WsUsers
    * const wsUsers = await prisma.wsUser.findMany()
    * ```
    */
  get wsUser(): Prisma.WsUserDelegate<ExtArgs, ClientOptions>;

  /**
   * `prisma.wsSession`: Exposes CRUD operations for the **WsSession** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more WsSessions
    * const wsSessions = await prisma.wsSession.findMany()
    * ```
    */
  get wsSession(): Prisma.WsSessionDelegate<ExtArgs, ClientOptions>;

  /**
   * `prisma.wsGhost`: Exposes CRUD operations for the **WsGhost** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more WsGhosts
    * const wsGhosts = await prisma.wsGhost.findMany()
    * ```
    */
  get wsGhost(): Prisma.WsGhostDelegate<ExtArgs, ClientOptions>;

  /**
   * `prisma.wsLadder`: Exposes CRUD operations for the **WsLadder** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more WsLadders
    * const wsLadders = await prisma.wsLadder.findMany()
    * ```
    */
  get wsLadder(): Prisma.WsLadderDelegate<ExtArgs, ClientOptions>;

  /**
   * `prisma.wsCohort`: Exposes CRUD operations for the **WsCohort** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more WsCohorts
    * const wsCohorts = await prisma.wsCohort.findMany()
    * ```
    */
  get wsCohort(): Prisma.WsCohortDelegate<ExtArgs, ClientOptions>;

  /**
   * `prisma.wsDaily`: Exposes CRUD operations for the **WsDaily** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more WsDailies
    * const wsDailies = await prisma.wsDaily.findMany()
    * ```
    */
  get wsDaily(): Prisma.WsDailyDelegate<ExtArgs, ClientOptions>;

  /**
   * `prisma.wsFriendDuel`: Exposes CRUD operations for the **WsFriendDuel** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more WsFriendDuels
    * const wsFriendDuels = await prisma.wsFriendDuel.findMany()
    * ```
    */
  get wsFriendDuel(): Prisma.WsFriendDuelDelegate<ExtArgs, ClientOptions>;

  /**
   * `prisma.wsCosmetic`: Exposes CRUD operations for the **WsCosmetic** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more WsCosmetics
    * const wsCosmetics = await prisma.wsCosmetic.findMany()
    * ```
    */
  get wsCosmetic(): Prisma.WsCosmeticDelegate<ExtArgs, ClientOptions>;

  /**
   * `prisma.wsCardStat`: Exposes CRUD operations for the **WsCardStat** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more WsCardStats
    * const wsCardStats = await prisma.wsCardStat.findMany()
    * ```
    */
  get wsCardStat(): Prisma.WsCardStatDelegate<ExtArgs, ClientOptions>;
}

export namespace Prisma {
  export import DMMF = runtime.DMMF

  export type PrismaPromise<T> = $Public.PrismaPromise<T>

  /**
   * Validator
   */
  export import validator = runtime.Public.validator

  /**
   * Prisma Errors
   */
  export import PrismaClientKnownRequestError = runtime.PrismaClientKnownRequestError
  export import PrismaClientUnknownRequestError = runtime.PrismaClientUnknownRequestError
  export import PrismaClientRustPanicError = runtime.PrismaClientRustPanicError
  export import PrismaClientInitializationError = runtime.PrismaClientInitializationError
  export import PrismaClientValidationError = runtime.PrismaClientValidationError

  /**
   * Re-export of sql-template-tag
   */
  export import sql = runtime.sqltag
  export import empty = runtime.empty
  export import join = runtime.join
  export import raw = runtime.raw
  export import Sql = runtime.Sql



  /**
   * Decimal.js
   */
  export import Decimal = runtime.Decimal

  export type DecimalJsLike = runtime.DecimalJsLike

  /**
   * Metrics
   */
  export type Metrics = runtime.Metrics
  export type Metric<T> = runtime.Metric<T>
  export type MetricHistogram = runtime.MetricHistogram
  export type MetricHistogramBucket = runtime.MetricHistogramBucket

  /**
  * Extensions
  */
  export import Extension = $Extensions.UserArgs
  export import getExtensionContext = runtime.Extensions.getExtensionContext
  export import Args = $Public.Args
  export import Payload = $Public.Payload
  export import Result = $Public.Result
  export import Exact = $Public.Exact

  /**
   * Prisma Client JS version: 6.19.2
   * Query Engine version: c2990dca591cba766e3b7ef5d9e8a84796e47ab7
   */
  export type PrismaVersion = {
    client: string
  }

  export const prismaVersion: PrismaVersion

  /**
   * Utility Types
   */


  export import Bytes = runtime.Bytes
  export import JsonObject = runtime.JsonObject
  export import JsonArray = runtime.JsonArray
  export import JsonValue = runtime.JsonValue
  export import InputJsonObject = runtime.InputJsonObject
  export import InputJsonArray = runtime.InputJsonArray
  export import InputJsonValue = runtime.InputJsonValue

  /**
   * Types of the values used to represent different kinds of `null` values when working with JSON fields.
   *
   * @see https://www.prisma.io/docs/concepts/components/prisma-client/working-with-fields/working-with-json-fields#filtering-on-a-json-field
   */
  namespace NullTypes {
    /**
    * Type of `Prisma.DbNull`.
    *
    * You cannot use other instances of this class. Please use the `Prisma.DbNull` value.
    *
    * @see https://www.prisma.io/docs/concepts/components/prisma-client/working-with-fields/working-with-json-fields#filtering-on-a-json-field
    */
    class DbNull {
      private DbNull: never
      private constructor()
    }

    /**
    * Type of `Prisma.JsonNull`.
    *
    * You cannot use other instances of this class. Please use the `Prisma.JsonNull` value.
    *
    * @see https://www.prisma.io/docs/concepts/components/prisma-client/working-with-fields/working-with-json-fields#filtering-on-a-json-field
    */
    class JsonNull {
      private JsonNull: never
      private constructor()
    }

    /**
    * Type of `Prisma.AnyNull`.
    *
    * You cannot use other instances of this class. Please use the `Prisma.AnyNull` value.
    *
    * @see https://www.prisma.io/docs/concepts/components/prisma-client/working-with-fields/working-with-json-fields#filtering-on-a-json-field
    */
    class AnyNull {
      private AnyNull: never
      private constructor()
    }
  }

  /**
   * Helper for filtering JSON entries that have `null` on the database (empty on the db)
   *
   * @see https://www.prisma.io/docs/concepts/components/prisma-client/working-with-fields/working-with-json-fields#filtering-on-a-json-field
   */
  export const DbNull: NullTypes.DbNull

  /**
   * Helper for filtering JSON entries that have JSON `null` values (not empty on the db)
   *
   * @see https://www.prisma.io/docs/concepts/components/prisma-client/working-with-fields/working-with-json-fields#filtering-on-a-json-field
   */
  export const JsonNull: NullTypes.JsonNull

  /**
   * Helper for filtering JSON entries that are `Prisma.DbNull` or `Prisma.JsonNull`
   *
   * @see https://www.prisma.io/docs/concepts/components/prisma-client/working-with-fields/working-with-json-fields#filtering-on-a-json-field
   */
  export const AnyNull: NullTypes.AnyNull

  type SelectAndInclude = {
    select: any
    include: any
  }

  type SelectAndOmit = {
    select: any
    omit: any
  }

  /**
   * Get the type of the value, that the Promise holds.
   */
  export type PromiseType<T extends PromiseLike<any>> = T extends PromiseLike<infer U> ? U : T;

  /**
   * Get the return type of a function which returns a Promise.
   */
  export type PromiseReturnType<T extends (...args: any) => $Utils.JsPromise<any>> = PromiseType<ReturnType<T>>

  /**
   * From T, pick a set of properties whose keys are in the union K
   */
  type Prisma__Pick<T, K extends keyof T> = {
      [P in K]: T[P];
  };


  export type Enumerable<T> = T | Array<T>;

  export type RequiredKeys<T> = {
    [K in keyof T]-?: {} extends Prisma__Pick<T, K> ? never : K
  }[keyof T]

  export type TruthyKeys<T> = keyof {
    [K in keyof T as T[K] extends false | undefined | null ? never : K]: K
  }

  export type TrueKeys<T> = TruthyKeys<Prisma__Pick<T, RequiredKeys<T>>>

  /**
   * Subset
   * @desc From `T` pick properties that exist in `U`. Simple version of Intersection
   */
  export type Subset<T, U> = {
    [key in keyof T]: key extends keyof U ? T[key] : never;
  };

  /**
   * SelectSubset
   * @desc From `T` pick properties that exist in `U`. Simple version of Intersection.
   * Additionally, it validates, if both select and include are present. If the case, it errors.
   */
  export type SelectSubset<T, U> = {
    [key in keyof T]: key extends keyof U ? T[key] : never
  } &
    (T extends SelectAndInclude
      ? 'Please either choose `select` or `include`.'
      : T extends SelectAndOmit
        ? 'Please either choose `select` or `omit`.'
        : {})

  /**
   * Subset + Intersection
   * @desc From `T` pick properties that exist in `U` and intersect `K`
   */
  export type SubsetIntersection<T, U, K> = {
    [key in keyof T]: key extends keyof U ? T[key] : never
  } &
    K

  type Without<T, U> = { [P in Exclude<keyof T, keyof U>]?: never };

  /**
   * XOR is needed to have a real mutually exclusive union type
   * https://stackoverflow.com/questions/42123407/does-typescript-support-mutually-exclusive-types
   */
  type XOR<T, U> =
    T extends object ?
    U extends object ?
      (Without<T, U> & U) | (Without<U, T> & T)
    : U : T


  /**
   * Is T a Record?
   */
  type IsObject<T extends any> = T extends Array<any>
  ? False
  : T extends Date
  ? False
  : T extends Uint8Array
  ? False
  : T extends BigInt
  ? False
  : T extends object
  ? True
  : False


  /**
   * If it's T[], return T
   */
  export type UnEnumerate<T extends unknown> = T extends Array<infer U> ? U : T

  /**
   * From ts-toolbelt
   */

  type __Either<O extends object, K extends Key> = Omit<O, K> &
    {
      // Merge all but K
      [P in K]: Prisma__Pick<O, P & keyof O> // With K possibilities
    }[K]

  type EitherStrict<O extends object, K extends Key> = Strict<__Either<O, K>>

  type EitherLoose<O extends object, K extends Key> = ComputeRaw<__Either<O, K>>

  type _Either<
    O extends object,
    K extends Key,
    strict extends Boolean
  > = {
    1: EitherStrict<O, K>
    0: EitherLoose<O, K>
  }[strict]

  type Either<
    O extends object,
    K extends Key,
    strict extends Boolean = 1
  > = O extends unknown ? _Either<O, K, strict> : never

  export type Union = any

  type PatchUndefined<O extends object, O1 extends object> = {
    [K in keyof O]: O[K] extends undefined ? At<O1, K> : O[K]
  } & {}

  /** Helper Types for "Merge" **/
  export type IntersectOf<U extends Union> = (
    U extends unknown ? (k: U) => void : never
  ) extends (k: infer I) => void
    ? I
    : never

  export type Overwrite<O extends object, O1 extends object> = {
      [K in keyof O]: K extends keyof O1 ? O1[K] : O[K];
  } & {};

  type _Merge<U extends object> = IntersectOf<Overwrite<U, {
      [K in keyof U]-?: At<U, K>;
  }>>;

  type Key = string | number | symbol;
  type AtBasic<O extends object, K extends Key> = K extends keyof O ? O[K] : never;
  type AtStrict<O extends object, K extends Key> = O[K & keyof O];
  type AtLoose<O extends object, K extends Key> = O extends unknown ? AtStrict<O, K> : never;
  export type At<O extends object, K extends Key, strict extends Boolean = 1> = {
      1: AtStrict<O, K>;
      0: AtLoose<O, K>;
  }[strict];

  export type ComputeRaw<A extends any> = A extends Function ? A : {
    [K in keyof A]: A[K];
  } & {};

  export type OptionalFlat<O> = {
    [K in keyof O]?: O[K];
  } & {};

  type _Record<K extends keyof any, T> = {
    [P in K]: T;
  };

  // cause typescript not to expand types and preserve names
  type NoExpand<T> = T extends unknown ? T : never;

  // this type assumes the passed object is entirely optional
  type AtLeast<O extends object, K extends string> = NoExpand<
    O extends unknown
    ? | (K extends keyof O ? { [P in K]: O[P] } & O : O)
      | {[P in keyof O as P extends K ? P : never]-?: O[P]} & O
    : never>;

  type _Strict<U, _U = U> = U extends unknown ? U & OptionalFlat<_Record<Exclude<Keys<_U>, keyof U>, never>> : never;

  export type Strict<U extends object> = ComputeRaw<_Strict<U>>;
  /** End Helper Types for "Merge" **/

  export type Merge<U extends object> = ComputeRaw<_Merge<Strict<U>>>;

  /**
  A [[Boolean]]
  */
  export type Boolean = True | False

  // /**
  // 1
  // */
  export type True = 1

  /**
  0
  */
  export type False = 0

  export type Not<B extends Boolean> = {
    0: 1
    1: 0
  }[B]

  export type Extends<A1 extends any, A2 extends any> = [A1] extends [never]
    ? 0 // anything `never` is false
    : A1 extends A2
    ? 1
    : 0

  export type Has<U extends Union, U1 extends Union> = Not<
    Extends<Exclude<U1, U>, U1>
  >

  export type Or<B1 extends Boolean, B2 extends Boolean> = {
    0: {
      0: 0
      1: 1
    }
    1: {
      0: 1
      1: 1
    }
  }[B1][B2]

  export type Keys<U extends Union> = U extends unknown ? keyof U : never

  type Cast<A, B> = A extends B ? A : B;

  export const type: unique symbol;



  /**
   * Used by group by
   */

  export type GetScalarType<T, O> = O extends object ? {
    [P in keyof T]: P extends keyof O
      ? O[P]
      : never
  } : never

  type FieldPaths<
    T,
    U = Omit<T, '_avg' | '_sum' | '_count' | '_min' | '_max'>
  > = IsObject<T> extends True ? U : T

  type GetHavingFields<T> = {
    [K in keyof T]: Or<
      Or<Extends<'OR', K>, Extends<'AND', K>>,
      Extends<'NOT', K>
    > extends True
      ? // infer is only needed to not hit TS limit
        // based on the brilliant idea of Pierre-Antoine Mills
        // https://github.com/microsoft/TypeScript/issues/30188#issuecomment-478938437
        T[K] extends infer TK
        ? GetHavingFields<UnEnumerate<TK> extends object ? Merge<UnEnumerate<TK>> : never>
        : never
      : {} extends FieldPaths<T[K]>
      ? never
      : K
  }[keyof T]

  /**
   * Convert tuple to union
   */
  type _TupleToUnion<T> = T extends (infer E)[] ? E : never
  type TupleToUnion<K extends readonly any[]> = _TupleToUnion<K>
  type MaybeTupleToUnion<T> = T extends any[] ? TupleToUnion<T> : T

  /**
   * Like `Pick`, but additionally can also accept an array of keys
   */
  type PickEnumerable<T, K extends Enumerable<keyof T> | keyof T> = Prisma__Pick<T, MaybeTupleToUnion<K>>

  /**
   * Exclude all keys with underscores
   */
  type ExcludeUnderscoreKeys<T extends string> = T extends `_${string}` ? never : T


  export type FieldRef<Model, FieldType> = runtime.FieldRef<Model, FieldType>

  type FieldRefInputType<Model, FieldType> = Model extends never ? never : FieldRef<Model, FieldType>


  export const ModelName: {
    WsUser: 'WsUser',
    WsSession: 'WsSession',
    WsGhost: 'WsGhost',
    WsLadder: 'WsLadder',
    WsCohort: 'WsCohort',
    WsDaily: 'WsDaily',
    WsFriendDuel: 'WsFriendDuel',
    WsCosmetic: 'WsCosmetic',
    WsCardStat: 'WsCardStat'
  };

  export type ModelName = (typeof ModelName)[keyof typeof ModelName]


  export type Datasources = {
    db?: Datasource
  }

  interface TypeMapCb<ClientOptions = {}> extends $Utils.Fn<{extArgs: $Extensions.InternalArgs }, $Utils.Record<string, any>> {
    returns: Prisma.TypeMap<this['params']['extArgs'], ClientOptions extends { omit: infer OmitOptions } ? OmitOptions : {}>
  }

  export type TypeMap<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> = {
    globalOmitOptions: {
      omit: GlobalOmitOptions
    }
    meta: {
      modelProps: "wsUser" | "wsSession" | "wsGhost" | "wsLadder" | "wsCohort" | "wsDaily" | "wsFriendDuel" | "wsCosmetic" | "wsCardStat"
      txIsolationLevel: Prisma.TransactionIsolationLevel
    }
    model: {
      WsUser: {
        payload: Prisma.$WsUserPayload<ExtArgs>
        fields: Prisma.WsUserFieldRefs
        operations: {
          findUnique: {
            args: Prisma.WsUserFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$WsUserPayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.WsUserFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$WsUserPayload>
          }
          findFirst: {
            args: Prisma.WsUserFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$WsUserPayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.WsUserFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$WsUserPayload>
          }
          findMany: {
            args: Prisma.WsUserFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$WsUserPayload>[]
          }
          create: {
            args: Prisma.WsUserCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$WsUserPayload>
          }
          createMany: {
            args: Prisma.WsUserCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          createManyAndReturn: {
            args: Prisma.WsUserCreateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$WsUserPayload>[]
          }
          delete: {
            args: Prisma.WsUserDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$WsUserPayload>
          }
          update: {
            args: Prisma.WsUserUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$WsUserPayload>
          }
          deleteMany: {
            args: Prisma.WsUserDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.WsUserUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateManyAndReturn: {
            args: Prisma.WsUserUpdateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$WsUserPayload>[]
          }
          upsert: {
            args: Prisma.WsUserUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$WsUserPayload>
          }
          aggregate: {
            args: Prisma.WsUserAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateWsUser>
          }
          groupBy: {
            args: Prisma.WsUserGroupByArgs<ExtArgs>
            result: $Utils.Optional<WsUserGroupByOutputType>[]
          }
          count: {
            args: Prisma.WsUserCountArgs<ExtArgs>
            result: $Utils.Optional<WsUserCountAggregateOutputType> | number
          }
        }
      }
      WsSession: {
        payload: Prisma.$WsSessionPayload<ExtArgs>
        fields: Prisma.WsSessionFieldRefs
        operations: {
          findUnique: {
            args: Prisma.WsSessionFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$WsSessionPayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.WsSessionFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$WsSessionPayload>
          }
          findFirst: {
            args: Prisma.WsSessionFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$WsSessionPayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.WsSessionFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$WsSessionPayload>
          }
          findMany: {
            args: Prisma.WsSessionFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$WsSessionPayload>[]
          }
          create: {
            args: Prisma.WsSessionCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$WsSessionPayload>
          }
          createMany: {
            args: Prisma.WsSessionCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          createManyAndReturn: {
            args: Prisma.WsSessionCreateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$WsSessionPayload>[]
          }
          delete: {
            args: Prisma.WsSessionDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$WsSessionPayload>
          }
          update: {
            args: Prisma.WsSessionUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$WsSessionPayload>
          }
          deleteMany: {
            args: Prisma.WsSessionDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.WsSessionUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateManyAndReturn: {
            args: Prisma.WsSessionUpdateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$WsSessionPayload>[]
          }
          upsert: {
            args: Prisma.WsSessionUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$WsSessionPayload>
          }
          aggregate: {
            args: Prisma.WsSessionAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateWsSession>
          }
          groupBy: {
            args: Prisma.WsSessionGroupByArgs<ExtArgs>
            result: $Utils.Optional<WsSessionGroupByOutputType>[]
          }
          count: {
            args: Prisma.WsSessionCountArgs<ExtArgs>
            result: $Utils.Optional<WsSessionCountAggregateOutputType> | number
          }
        }
      }
      WsGhost: {
        payload: Prisma.$WsGhostPayload<ExtArgs>
        fields: Prisma.WsGhostFieldRefs
        operations: {
          findUnique: {
            args: Prisma.WsGhostFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$WsGhostPayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.WsGhostFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$WsGhostPayload>
          }
          findFirst: {
            args: Prisma.WsGhostFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$WsGhostPayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.WsGhostFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$WsGhostPayload>
          }
          findMany: {
            args: Prisma.WsGhostFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$WsGhostPayload>[]
          }
          create: {
            args: Prisma.WsGhostCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$WsGhostPayload>
          }
          createMany: {
            args: Prisma.WsGhostCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          createManyAndReturn: {
            args: Prisma.WsGhostCreateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$WsGhostPayload>[]
          }
          delete: {
            args: Prisma.WsGhostDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$WsGhostPayload>
          }
          update: {
            args: Prisma.WsGhostUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$WsGhostPayload>
          }
          deleteMany: {
            args: Prisma.WsGhostDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.WsGhostUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateManyAndReturn: {
            args: Prisma.WsGhostUpdateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$WsGhostPayload>[]
          }
          upsert: {
            args: Prisma.WsGhostUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$WsGhostPayload>
          }
          aggregate: {
            args: Prisma.WsGhostAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateWsGhost>
          }
          groupBy: {
            args: Prisma.WsGhostGroupByArgs<ExtArgs>
            result: $Utils.Optional<WsGhostGroupByOutputType>[]
          }
          count: {
            args: Prisma.WsGhostCountArgs<ExtArgs>
            result: $Utils.Optional<WsGhostCountAggregateOutputType> | number
          }
        }
      }
      WsLadder: {
        payload: Prisma.$WsLadderPayload<ExtArgs>
        fields: Prisma.WsLadderFieldRefs
        operations: {
          findUnique: {
            args: Prisma.WsLadderFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$WsLadderPayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.WsLadderFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$WsLadderPayload>
          }
          findFirst: {
            args: Prisma.WsLadderFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$WsLadderPayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.WsLadderFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$WsLadderPayload>
          }
          findMany: {
            args: Prisma.WsLadderFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$WsLadderPayload>[]
          }
          create: {
            args: Prisma.WsLadderCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$WsLadderPayload>
          }
          createMany: {
            args: Prisma.WsLadderCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          createManyAndReturn: {
            args: Prisma.WsLadderCreateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$WsLadderPayload>[]
          }
          delete: {
            args: Prisma.WsLadderDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$WsLadderPayload>
          }
          update: {
            args: Prisma.WsLadderUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$WsLadderPayload>
          }
          deleteMany: {
            args: Prisma.WsLadderDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.WsLadderUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateManyAndReturn: {
            args: Prisma.WsLadderUpdateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$WsLadderPayload>[]
          }
          upsert: {
            args: Prisma.WsLadderUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$WsLadderPayload>
          }
          aggregate: {
            args: Prisma.WsLadderAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateWsLadder>
          }
          groupBy: {
            args: Prisma.WsLadderGroupByArgs<ExtArgs>
            result: $Utils.Optional<WsLadderGroupByOutputType>[]
          }
          count: {
            args: Prisma.WsLadderCountArgs<ExtArgs>
            result: $Utils.Optional<WsLadderCountAggregateOutputType> | number
          }
        }
      }
      WsCohort: {
        payload: Prisma.$WsCohortPayload<ExtArgs>
        fields: Prisma.WsCohortFieldRefs
        operations: {
          findUnique: {
            args: Prisma.WsCohortFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$WsCohortPayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.WsCohortFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$WsCohortPayload>
          }
          findFirst: {
            args: Prisma.WsCohortFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$WsCohortPayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.WsCohortFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$WsCohortPayload>
          }
          findMany: {
            args: Prisma.WsCohortFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$WsCohortPayload>[]
          }
          create: {
            args: Prisma.WsCohortCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$WsCohortPayload>
          }
          createMany: {
            args: Prisma.WsCohortCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          createManyAndReturn: {
            args: Prisma.WsCohortCreateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$WsCohortPayload>[]
          }
          delete: {
            args: Prisma.WsCohortDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$WsCohortPayload>
          }
          update: {
            args: Prisma.WsCohortUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$WsCohortPayload>
          }
          deleteMany: {
            args: Prisma.WsCohortDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.WsCohortUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateManyAndReturn: {
            args: Prisma.WsCohortUpdateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$WsCohortPayload>[]
          }
          upsert: {
            args: Prisma.WsCohortUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$WsCohortPayload>
          }
          aggregate: {
            args: Prisma.WsCohortAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateWsCohort>
          }
          groupBy: {
            args: Prisma.WsCohortGroupByArgs<ExtArgs>
            result: $Utils.Optional<WsCohortGroupByOutputType>[]
          }
          count: {
            args: Prisma.WsCohortCountArgs<ExtArgs>
            result: $Utils.Optional<WsCohortCountAggregateOutputType> | number
          }
        }
      }
      WsDaily: {
        payload: Prisma.$WsDailyPayload<ExtArgs>
        fields: Prisma.WsDailyFieldRefs
        operations: {
          findUnique: {
            args: Prisma.WsDailyFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$WsDailyPayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.WsDailyFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$WsDailyPayload>
          }
          findFirst: {
            args: Prisma.WsDailyFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$WsDailyPayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.WsDailyFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$WsDailyPayload>
          }
          findMany: {
            args: Prisma.WsDailyFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$WsDailyPayload>[]
          }
          create: {
            args: Prisma.WsDailyCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$WsDailyPayload>
          }
          createMany: {
            args: Prisma.WsDailyCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          createManyAndReturn: {
            args: Prisma.WsDailyCreateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$WsDailyPayload>[]
          }
          delete: {
            args: Prisma.WsDailyDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$WsDailyPayload>
          }
          update: {
            args: Prisma.WsDailyUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$WsDailyPayload>
          }
          deleteMany: {
            args: Prisma.WsDailyDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.WsDailyUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateManyAndReturn: {
            args: Prisma.WsDailyUpdateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$WsDailyPayload>[]
          }
          upsert: {
            args: Prisma.WsDailyUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$WsDailyPayload>
          }
          aggregate: {
            args: Prisma.WsDailyAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateWsDaily>
          }
          groupBy: {
            args: Prisma.WsDailyGroupByArgs<ExtArgs>
            result: $Utils.Optional<WsDailyGroupByOutputType>[]
          }
          count: {
            args: Prisma.WsDailyCountArgs<ExtArgs>
            result: $Utils.Optional<WsDailyCountAggregateOutputType> | number
          }
        }
      }
      WsFriendDuel: {
        payload: Prisma.$WsFriendDuelPayload<ExtArgs>
        fields: Prisma.WsFriendDuelFieldRefs
        operations: {
          findUnique: {
            args: Prisma.WsFriendDuelFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$WsFriendDuelPayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.WsFriendDuelFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$WsFriendDuelPayload>
          }
          findFirst: {
            args: Prisma.WsFriendDuelFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$WsFriendDuelPayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.WsFriendDuelFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$WsFriendDuelPayload>
          }
          findMany: {
            args: Prisma.WsFriendDuelFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$WsFriendDuelPayload>[]
          }
          create: {
            args: Prisma.WsFriendDuelCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$WsFriendDuelPayload>
          }
          createMany: {
            args: Prisma.WsFriendDuelCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          createManyAndReturn: {
            args: Prisma.WsFriendDuelCreateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$WsFriendDuelPayload>[]
          }
          delete: {
            args: Prisma.WsFriendDuelDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$WsFriendDuelPayload>
          }
          update: {
            args: Prisma.WsFriendDuelUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$WsFriendDuelPayload>
          }
          deleteMany: {
            args: Prisma.WsFriendDuelDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.WsFriendDuelUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateManyAndReturn: {
            args: Prisma.WsFriendDuelUpdateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$WsFriendDuelPayload>[]
          }
          upsert: {
            args: Prisma.WsFriendDuelUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$WsFriendDuelPayload>
          }
          aggregate: {
            args: Prisma.WsFriendDuelAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateWsFriendDuel>
          }
          groupBy: {
            args: Prisma.WsFriendDuelGroupByArgs<ExtArgs>
            result: $Utils.Optional<WsFriendDuelGroupByOutputType>[]
          }
          count: {
            args: Prisma.WsFriendDuelCountArgs<ExtArgs>
            result: $Utils.Optional<WsFriendDuelCountAggregateOutputType> | number
          }
        }
      }
      WsCosmetic: {
        payload: Prisma.$WsCosmeticPayload<ExtArgs>
        fields: Prisma.WsCosmeticFieldRefs
        operations: {
          findUnique: {
            args: Prisma.WsCosmeticFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$WsCosmeticPayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.WsCosmeticFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$WsCosmeticPayload>
          }
          findFirst: {
            args: Prisma.WsCosmeticFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$WsCosmeticPayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.WsCosmeticFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$WsCosmeticPayload>
          }
          findMany: {
            args: Prisma.WsCosmeticFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$WsCosmeticPayload>[]
          }
          create: {
            args: Prisma.WsCosmeticCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$WsCosmeticPayload>
          }
          createMany: {
            args: Prisma.WsCosmeticCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          createManyAndReturn: {
            args: Prisma.WsCosmeticCreateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$WsCosmeticPayload>[]
          }
          delete: {
            args: Prisma.WsCosmeticDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$WsCosmeticPayload>
          }
          update: {
            args: Prisma.WsCosmeticUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$WsCosmeticPayload>
          }
          deleteMany: {
            args: Prisma.WsCosmeticDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.WsCosmeticUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateManyAndReturn: {
            args: Prisma.WsCosmeticUpdateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$WsCosmeticPayload>[]
          }
          upsert: {
            args: Prisma.WsCosmeticUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$WsCosmeticPayload>
          }
          aggregate: {
            args: Prisma.WsCosmeticAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateWsCosmetic>
          }
          groupBy: {
            args: Prisma.WsCosmeticGroupByArgs<ExtArgs>
            result: $Utils.Optional<WsCosmeticGroupByOutputType>[]
          }
          count: {
            args: Prisma.WsCosmeticCountArgs<ExtArgs>
            result: $Utils.Optional<WsCosmeticCountAggregateOutputType> | number
          }
        }
      }
      WsCardStat: {
        payload: Prisma.$WsCardStatPayload<ExtArgs>
        fields: Prisma.WsCardStatFieldRefs
        operations: {
          findUnique: {
            args: Prisma.WsCardStatFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$WsCardStatPayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.WsCardStatFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$WsCardStatPayload>
          }
          findFirst: {
            args: Prisma.WsCardStatFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$WsCardStatPayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.WsCardStatFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$WsCardStatPayload>
          }
          findMany: {
            args: Prisma.WsCardStatFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$WsCardStatPayload>[]
          }
          create: {
            args: Prisma.WsCardStatCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$WsCardStatPayload>
          }
          createMany: {
            args: Prisma.WsCardStatCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          createManyAndReturn: {
            args: Prisma.WsCardStatCreateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$WsCardStatPayload>[]
          }
          delete: {
            args: Prisma.WsCardStatDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$WsCardStatPayload>
          }
          update: {
            args: Prisma.WsCardStatUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$WsCardStatPayload>
          }
          deleteMany: {
            args: Prisma.WsCardStatDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.WsCardStatUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateManyAndReturn: {
            args: Prisma.WsCardStatUpdateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$WsCardStatPayload>[]
          }
          upsert: {
            args: Prisma.WsCardStatUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$WsCardStatPayload>
          }
          aggregate: {
            args: Prisma.WsCardStatAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateWsCardStat>
          }
          groupBy: {
            args: Prisma.WsCardStatGroupByArgs<ExtArgs>
            result: $Utils.Optional<WsCardStatGroupByOutputType>[]
          }
          count: {
            args: Prisma.WsCardStatCountArgs<ExtArgs>
            result: $Utils.Optional<WsCardStatCountAggregateOutputType> | number
          }
        }
      }
    }
  } & {
    other: {
      payload: any
      operations: {
        $executeRaw: {
          args: [query: TemplateStringsArray | Prisma.Sql, ...values: any[]],
          result: any
        }
        $executeRawUnsafe: {
          args: [query: string, ...values: any[]],
          result: any
        }
        $queryRaw: {
          args: [query: TemplateStringsArray | Prisma.Sql, ...values: any[]],
          result: any
        }
        $queryRawUnsafe: {
          args: [query: string, ...values: any[]],
          result: any
        }
      }
    }
  }
  export const defineExtension: $Extensions.ExtendsHook<"define", Prisma.TypeMapCb, $Extensions.DefaultArgs>
  export type DefaultPrismaClient = PrismaClient
  export type ErrorFormat = 'pretty' | 'colorless' | 'minimal'
  export interface PrismaClientOptions {
    /**
     * Overwrites the datasource url from your schema.prisma file
     */
    datasources?: Datasources
    /**
     * Overwrites the datasource url from your schema.prisma file
     */
    datasourceUrl?: string
    /**
     * @default "colorless"
     */
    errorFormat?: ErrorFormat
    /**
     * @example
     * ```
     * // Shorthand for `emit: 'stdout'`
     * log: ['query', 'info', 'warn', 'error']
     * 
     * // Emit as events only
     * log: [
     *   { emit: 'event', level: 'query' },
     *   { emit: 'event', level: 'info' },
     *   { emit: 'event', level: 'warn' }
     *   { emit: 'event', level: 'error' }
     * ]
     * 
     * / Emit as events and log to stdout
     * og: [
     *  { emit: 'stdout', level: 'query' },
     *  { emit: 'stdout', level: 'info' },
     *  { emit: 'stdout', level: 'warn' }
     *  { emit: 'stdout', level: 'error' }
     * 
     * ```
     * Read more in our [docs](https://www.prisma.io/docs/reference/tools-and-interfaces/prisma-client/logging#the-log-option).
     */
    log?: (LogLevel | LogDefinition)[]
    /**
     * The default values for transactionOptions
     * maxWait ?= 2000
     * timeout ?= 5000
     */
    transactionOptions?: {
      maxWait?: number
      timeout?: number
      isolationLevel?: Prisma.TransactionIsolationLevel
    }
    /**
     * Instance of a Driver Adapter, e.g., like one provided by `@prisma/adapter-planetscale`
     */
    adapter?: runtime.SqlDriverAdapterFactory | null
    /**
     * Global configuration for omitting model fields by default.
     * 
     * @example
     * ```
     * const prisma = new PrismaClient({
     *   omit: {
     *     user: {
     *       password: true
     *     }
     *   }
     * })
     * ```
     */
    omit?: Prisma.GlobalOmitConfig
  }
  export type GlobalOmitConfig = {
    wsUser?: WsUserOmit
    wsSession?: WsSessionOmit
    wsGhost?: WsGhostOmit
    wsLadder?: WsLadderOmit
    wsCohort?: WsCohortOmit
    wsDaily?: WsDailyOmit
    wsFriendDuel?: WsFriendDuelOmit
    wsCosmetic?: WsCosmeticOmit
    wsCardStat?: WsCardStatOmit
  }

  /* Types for Logging */
  export type LogLevel = 'info' | 'query' | 'warn' | 'error'
  export type LogDefinition = {
    level: LogLevel
    emit: 'stdout' | 'event'
  }

  export type CheckIsLogLevel<T> = T extends LogLevel ? T : never;

  export type GetLogType<T> = CheckIsLogLevel<
    T extends LogDefinition ? T['level'] : T
  >;

  export type GetEvents<T extends any[]> = T extends Array<LogLevel | LogDefinition>
    ? GetLogType<T[number]>
    : never;

  export type QueryEvent = {
    timestamp: Date
    query: string
    params: string
    duration: number
    target: string
  }

  export type LogEvent = {
    timestamp: Date
    message: string
    target: string
  }
  /* End Types for Logging */


  export type PrismaAction =
    | 'findUnique'
    | 'findUniqueOrThrow'
    | 'findMany'
    | 'findFirst'
    | 'findFirstOrThrow'
    | 'create'
    | 'createMany'
    | 'createManyAndReturn'
    | 'update'
    | 'updateMany'
    | 'updateManyAndReturn'
    | 'upsert'
    | 'delete'
    | 'deleteMany'
    | 'executeRaw'
    | 'queryRaw'
    | 'aggregate'
    | 'count'
    | 'runCommandRaw'
    | 'findRaw'
    | 'groupBy'

  // tested in getLogLevel.test.ts
  export function getLogLevel(log: Array<LogLevel | LogDefinition>): LogLevel | undefined;

  /**
   * `PrismaClient` proxy available in interactive transactions.
   */
  export type TransactionClient = Omit<Prisma.DefaultPrismaClient, runtime.ITXClientDenyList>

  export type Datasource = {
    url?: string
  }

  /**
   * Count Types
   */



  /**
   * Models
   */

  /**
   * Model WsUser
   */

  export type AggregateWsUser = {
    _count: WsUserCountAggregateOutputType | null
    _avg: WsUserAvgAggregateOutputType | null
    _sum: WsUserSumAggregateOutputType | null
    _min: WsUserMinAggregateOutputType | null
    _max: WsUserMaxAggregateOutputType | null
  }

  export type WsUserAvgAggregateOutputType = {
    mmr: number | null
    rankLvl: number | null
    xp: number | null
  }

  export type WsUserSumAggregateOutputType = {
    mmr: number | null
    rankLvl: number | null
    xp: number | null
  }

  export type WsUserMinAggregateOutputType = {
    id: string | null
    nick: string | null
    mmr: number | null
    lang: string | null
    ghostOptOut: boolean | null
    rankLvl: number | null
    xp: number | null
    recoveryCode: string | null
    settings: string | null
    createdAt: Date | null
  }

  export type WsUserMaxAggregateOutputType = {
    id: string | null
    nick: string | null
    mmr: number | null
    lang: string | null
    ghostOptOut: boolean | null
    rankLvl: number | null
    xp: number | null
    recoveryCode: string | null
    settings: string | null
    createdAt: Date | null
  }

  export type WsUserCountAggregateOutputType = {
    id: number
    nick: number
    mmr: number
    lang: number
    ghostOptOut: number
    rankLvl: number
    xp: number
    recoveryCode: number
    settings: number
    createdAt: number
    _all: number
  }


  export type WsUserAvgAggregateInputType = {
    mmr?: true
    rankLvl?: true
    xp?: true
  }

  export type WsUserSumAggregateInputType = {
    mmr?: true
    rankLvl?: true
    xp?: true
  }

  export type WsUserMinAggregateInputType = {
    id?: true
    nick?: true
    mmr?: true
    lang?: true
    ghostOptOut?: true
    rankLvl?: true
    xp?: true
    recoveryCode?: true
    settings?: true
    createdAt?: true
  }

  export type WsUserMaxAggregateInputType = {
    id?: true
    nick?: true
    mmr?: true
    lang?: true
    ghostOptOut?: true
    rankLvl?: true
    xp?: true
    recoveryCode?: true
    settings?: true
    createdAt?: true
  }

  export type WsUserCountAggregateInputType = {
    id?: true
    nick?: true
    mmr?: true
    lang?: true
    ghostOptOut?: true
    rankLvl?: true
    xp?: true
    recoveryCode?: true
    settings?: true
    createdAt?: true
    _all?: true
  }

  export type WsUserAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which WsUser to aggregate.
     */
    where?: WsUserWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of WsUsers to fetch.
     */
    orderBy?: WsUserOrderByWithRelationInput | WsUserOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: WsUserWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` WsUsers from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` WsUsers.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned WsUsers
    **/
    _count?: true | WsUserCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to average
    **/
    _avg?: WsUserAvgAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to sum
    **/
    _sum?: WsUserSumAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: WsUserMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: WsUserMaxAggregateInputType
  }

  export type GetWsUserAggregateType<T extends WsUserAggregateArgs> = {
        [P in keyof T & keyof AggregateWsUser]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateWsUser[P]>
      : GetScalarType<T[P], AggregateWsUser[P]>
  }




  export type WsUserGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: WsUserWhereInput
    orderBy?: WsUserOrderByWithAggregationInput | WsUserOrderByWithAggregationInput[]
    by: WsUserScalarFieldEnum[] | WsUserScalarFieldEnum
    having?: WsUserScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: WsUserCountAggregateInputType | true
    _avg?: WsUserAvgAggregateInputType
    _sum?: WsUserSumAggregateInputType
    _min?: WsUserMinAggregateInputType
    _max?: WsUserMaxAggregateInputType
  }

  export type WsUserGroupByOutputType = {
    id: string
    nick: string
    mmr: number
    lang: string
    ghostOptOut: boolean
    rankLvl: number
    xp: number
    recoveryCode: string | null
    settings: string | null
    createdAt: Date
    _count: WsUserCountAggregateOutputType | null
    _avg: WsUserAvgAggregateOutputType | null
    _sum: WsUserSumAggregateOutputType | null
    _min: WsUserMinAggregateOutputType | null
    _max: WsUserMaxAggregateOutputType | null
  }

  type GetWsUserGroupByPayload<T extends WsUserGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<WsUserGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof WsUserGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], WsUserGroupByOutputType[P]>
            : GetScalarType<T[P], WsUserGroupByOutputType[P]>
        }
      >
    >


  export type WsUserSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    nick?: boolean
    mmr?: boolean
    lang?: boolean
    ghostOptOut?: boolean
    rankLvl?: boolean
    xp?: boolean
    recoveryCode?: boolean
    settings?: boolean
    createdAt?: boolean
  }, ExtArgs["result"]["wsUser"]>

  export type WsUserSelectCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    nick?: boolean
    mmr?: boolean
    lang?: boolean
    ghostOptOut?: boolean
    rankLvl?: boolean
    xp?: boolean
    recoveryCode?: boolean
    settings?: boolean
    createdAt?: boolean
  }, ExtArgs["result"]["wsUser"]>

  export type WsUserSelectUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    nick?: boolean
    mmr?: boolean
    lang?: boolean
    ghostOptOut?: boolean
    rankLvl?: boolean
    xp?: boolean
    recoveryCode?: boolean
    settings?: boolean
    createdAt?: boolean
  }, ExtArgs["result"]["wsUser"]>

  export type WsUserSelectScalar = {
    id?: boolean
    nick?: boolean
    mmr?: boolean
    lang?: boolean
    ghostOptOut?: boolean
    rankLvl?: boolean
    xp?: boolean
    recoveryCode?: boolean
    settings?: boolean
    createdAt?: boolean
  }

  export type WsUserOmit<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetOmit<"id" | "nick" | "mmr" | "lang" | "ghostOptOut" | "rankLvl" | "xp" | "recoveryCode" | "settings" | "createdAt", ExtArgs["result"]["wsUser"]>

  export type $WsUserPayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "WsUser"
    objects: {}
    scalars: $Extensions.GetPayloadResult<{
      id: string
      nick: string
      mmr: number
      lang: string
      ghostOptOut: boolean
      rankLvl: number
      xp: number
      recoveryCode: string | null
      settings: string | null
      createdAt: Date
    }, ExtArgs["result"]["wsUser"]>
    composites: {}
  }

  type WsUserGetPayload<S extends boolean | null | undefined | WsUserDefaultArgs> = $Result.GetResult<Prisma.$WsUserPayload, S>

  type WsUserCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> =
    Omit<WsUserFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
      select?: WsUserCountAggregateInputType | true
    }

  export interface WsUserDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['WsUser'], meta: { name: 'WsUser' } }
    /**
     * Find zero or one WsUser that matches the filter.
     * @param {WsUserFindUniqueArgs} args - Arguments to find a WsUser
     * @example
     * // Get one WsUser
     * const wsUser = await prisma.wsUser.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends WsUserFindUniqueArgs>(args: SelectSubset<T, WsUserFindUniqueArgs<ExtArgs>>): Prisma__WsUserClient<$Result.GetResult<Prisma.$WsUserPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find one WsUser that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {WsUserFindUniqueOrThrowArgs} args - Arguments to find a WsUser
     * @example
     * // Get one WsUser
     * const wsUser = await prisma.wsUser.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends WsUserFindUniqueOrThrowArgs>(args: SelectSubset<T, WsUserFindUniqueOrThrowArgs<ExtArgs>>): Prisma__WsUserClient<$Result.GetResult<Prisma.$WsUserPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first WsUser that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {WsUserFindFirstArgs} args - Arguments to find a WsUser
     * @example
     * // Get one WsUser
     * const wsUser = await prisma.wsUser.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends WsUserFindFirstArgs>(args?: SelectSubset<T, WsUserFindFirstArgs<ExtArgs>>): Prisma__WsUserClient<$Result.GetResult<Prisma.$WsUserPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first WsUser that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {WsUserFindFirstOrThrowArgs} args - Arguments to find a WsUser
     * @example
     * // Get one WsUser
     * const wsUser = await prisma.wsUser.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends WsUserFindFirstOrThrowArgs>(args?: SelectSubset<T, WsUserFindFirstOrThrowArgs<ExtArgs>>): Prisma__WsUserClient<$Result.GetResult<Prisma.$WsUserPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find zero or more WsUsers that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {WsUserFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all WsUsers
     * const wsUsers = await prisma.wsUser.findMany()
     * 
     * // Get first 10 WsUsers
     * const wsUsers = await prisma.wsUser.findMany({ take: 10 })
     * 
     * // Only select the `id`
     * const wsUserWithIdOnly = await prisma.wsUser.findMany({ select: { id: true } })
     * 
     */
    findMany<T extends WsUserFindManyArgs>(args?: SelectSubset<T, WsUserFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$WsUserPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>

    /**
     * Create a WsUser.
     * @param {WsUserCreateArgs} args - Arguments to create a WsUser.
     * @example
     * // Create one WsUser
     * const WsUser = await prisma.wsUser.create({
     *   data: {
     *     // ... data to create a WsUser
     *   }
     * })
     * 
     */
    create<T extends WsUserCreateArgs>(args: SelectSubset<T, WsUserCreateArgs<ExtArgs>>): Prisma__WsUserClient<$Result.GetResult<Prisma.$WsUserPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Create many WsUsers.
     * @param {WsUserCreateManyArgs} args - Arguments to create many WsUsers.
     * @example
     * // Create many WsUsers
     * const wsUser = await prisma.wsUser.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends WsUserCreateManyArgs>(args?: SelectSubset<T, WsUserCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create many WsUsers and returns the data saved in the database.
     * @param {WsUserCreateManyAndReturnArgs} args - Arguments to create many WsUsers.
     * @example
     * // Create many WsUsers
     * const wsUser = await prisma.wsUser.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Create many WsUsers and only return the `id`
     * const wsUserWithIdOnly = await prisma.wsUser.createManyAndReturn({
     *   select: { id: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    createManyAndReturn<T extends WsUserCreateManyAndReturnArgs>(args?: SelectSubset<T, WsUserCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$WsUserPayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>

    /**
     * Delete a WsUser.
     * @param {WsUserDeleteArgs} args - Arguments to delete one WsUser.
     * @example
     * // Delete one WsUser
     * const WsUser = await prisma.wsUser.delete({
     *   where: {
     *     // ... filter to delete one WsUser
     *   }
     * })
     * 
     */
    delete<T extends WsUserDeleteArgs>(args: SelectSubset<T, WsUserDeleteArgs<ExtArgs>>): Prisma__WsUserClient<$Result.GetResult<Prisma.$WsUserPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Update one WsUser.
     * @param {WsUserUpdateArgs} args - Arguments to update one WsUser.
     * @example
     * // Update one WsUser
     * const wsUser = await prisma.wsUser.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends WsUserUpdateArgs>(args: SelectSubset<T, WsUserUpdateArgs<ExtArgs>>): Prisma__WsUserClient<$Result.GetResult<Prisma.$WsUserPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Delete zero or more WsUsers.
     * @param {WsUserDeleteManyArgs} args - Arguments to filter WsUsers to delete.
     * @example
     * // Delete a few WsUsers
     * const { count } = await prisma.wsUser.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends WsUserDeleteManyArgs>(args?: SelectSubset<T, WsUserDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more WsUsers.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {WsUserUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many WsUsers
     * const wsUser = await prisma.wsUser.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends WsUserUpdateManyArgs>(args: SelectSubset<T, WsUserUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more WsUsers and returns the data updated in the database.
     * @param {WsUserUpdateManyAndReturnArgs} args - Arguments to update many WsUsers.
     * @example
     * // Update many WsUsers
     * const wsUser = await prisma.wsUser.updateManyAndReturn({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Update zero or more WsUsers and only return the `id`
     * const wsUserWithIdOnly = await prisma.wsUser.updateManyAndReturn({
     *   select: { id: true },
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    updateManyAndReturn<T extends WsUserUpdateManyAndReturnArgs>(args: SelectSubset<T, WsUserUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$WsUserPayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>

    /**
     * Create or update one WsUser.
     * @param {WsUserUpsertArgs} args - Arguments to update or create a WsUser.
     * @example
     * // Update or create a WsUser
     * const wsUser = await prisma.wsUser.upsert({
     *   create: {
     *     // ... data to create a WsUser
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the WsUser we want to update
     *   }
     * })
     */
    upsert<T extends WsUserUpsertArgs>(args: SelectSubset<T, WsUserUpsertArgs<ExtArgs>>): Prisma__WsUserClient<$Result.GetResult<Prisma.$WsUserPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>


    /**
     * Count the number of WsUsers.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {WsUserCountArgs} args - Arguments to filter WsUsers to count.
     * @example
     * // Count the number of WsUsers
     * const count = await prisma.wsUser.count({
     *   where: {
     *     // ... the filter for the WsUsers we want to count
     *   }
     * })
    **/
    count<T extends WsUserCountArgs>(
      args?: Subset<T, WsUserCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], WsUserCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a WsUser.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {WsUserAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
     * @example
     * // Ordered by age ascending
     * // Where email contains prisma.io
     * // Limited to the 10 users
     * const aggregations = await prisma.user.aggregate({
     *   _avg: {
     *     age: true,
     *   },
     *   where: {
     *     email: {
     *       contains: "prisma.io",
     *     },
     *   },
     *   orderBy: {
     *     age: "asc",
     *   },
     *   take: 10,
     * })
    **/
    aggregate<T extends WsUserAggregateArgs>(args: Subset<T, WsUserAggregateArgs>): Prisma.PrismaPromise<GetWsUserAggregateType<T>>

    /**
     * Group by WsUser.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {WsUserGroupByArgs} args - Group by arguments.
     * @example
     * // Group by city, order by createdAt, get count
     * const result = await prisma.user.groupBy({
     *   by: ['city', 'createdAt'],
     *   orderBy: {
     *     createdAt: true
     *   },
     *   _count: {
     *     _all: true
     *   },
     * })
     * 
    **/
    groupBy<
      T extends WsUserGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: WsUserGroupByArgs['orderBy'] }
        : { orderBy?: WsUserGroupByArgs['orderBy'] },
      OrderFields extends ExcludeUnderscoreKeys<Keys<MaybeTupleToUnion<T['orderBy']>>>,
      ByFields extends MaybeTupleToUnion<T['by']>,
      ByValid extends Has<ByFields, OrderFields>,
      HavingFields extends GetHavingFields<T['having']>,
      HavingValid extends Has<ByFields, HavingFields>,
      ByEmpty extends T['by'] extends never[] ? True : False,
      InputErrors extends ByEmpty extends True
      ? `Error: "by" must not be empty.`
      : HavingValid extends False
      ? {
          [P in HavingFields]: P extends ByFields
            ? never
            : P extends string
            ? `Error: Field "${P}" used in "having" needs to be provided in "by".`
            : [
                Error,
                'Field ',
                P,
                ` in "having" needs to be provided in "by"`,
              ]
        }[HavingFields]
      : 'take' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "take", you also need to provide "orderBy"'
      : 'skip' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "skip", you also need to provide "orderBy"'
      : ByValid extends True
      ? {}
      : {
          [P in OrderFields]: P extends ByFields
            ? never
            : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
        }[OrderFields]
    >(args: SubsetIntersection<T, WsUserGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetWsUserGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the WsUser model
   */
  readonly fields: WsUserFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for WsUser.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__WsUserClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    /**
     * Attaches callbacks for the resolution and/or rejection of the Promise.
     * @param onfulfilled The callback to execute when the Promise is resolved.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of which ever callback is executed.
     */
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): $Utils.JsPromise<TResult1 | TResult2>
    /**
     * Attaches a callback for only the rejection of the Promise.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of the callback.
     */
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): $Utils.JsPromise<T | TResult>
    /**
     * Attaches a callback that is invoked when the Promise is settled (fulfilled or rejected). The
     * resolved value cannot be modified from the callback.
     * @param onfinally The callback to execute when the Promise is settled (fulfilled or rejected).
     * @returns A Promise for the completion of the callback.
     */
    finally(onfinally?: (() => void) | undefined | null): $Utils.JsPromise<T>
  }




  /**
   * Fields of the WsUser model
   */
  interface WsUserFieldRefs {
    readonly id: FieldRef<"WsUser", 'String'>
    readonly nick: FieldRef<"WsUser", 'String'>
    readonly mmr: FieldRef<"WsUser", 'Int'>
    readonly lang: FieldRef<"WsUser", 'String'>
    readonly ghostOptOut: FieldRef<"WsUser", 'Boolean'>
    readonly rankLvl: FieldRef<"WsUser", 'Int'>
    readonly xp: FieldRef<"WsUser", 'Int'>
    readonly recoveryCode: FieldRef<"WsUser", 'String'>
    readonly settings: FieldRef<"WsUser", 'String'>
    readonly createdAt: FieldRef<"WsUser", 'DateTime'>
  }
    

  // Custom InputTypes
  /**
   * WsUser findUnique
   */
  export type WsUserFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the WsUser
     */
    select?: WsUserSelect<ExtArgs> | null
    /**
     * Omit specific fields from the WsUser
     */
    omit?: WsUserOmit<ExtArgs> | null
    /**
     * Filter, which WsUser to fetch.
     */
    where: WsUserWhereUniqueInput
  }

  /**
   * WsUser findUniqueOrThrow
   */
  export type WsUserFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the WsUser
     */
    select?: WsUserSelect<ExtArgs> | null
    /**
     * Omit specific fields from the WsUser
     */
    omit?: WsUserOmit<ExtArgs> | null
    /**
     * Filter, which WsUser to fetch.
     */
    where: WsUserWhereUniqueInput
  }

  /**
   * WsUser findFirst
   */
  export type WsUserFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the WsUser
     */
    select?: WsUserSelect<ExtArgs> | null
    /**
     * Omit specific fields from the WsUser
     */
    omit?: WsUserOmit<ExtArgs> | null
    /**
     * Filter, which WsUser to fetch.
     */
    where?: WsUserWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of WsUsers to fetch.
     */
    orderBy?: WsUserOrderByWithRelationInput | WsUserOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for WsUsers.
     */
    cursor?: WsUserWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` WsUsers from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` WsUsers.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of WsUsers.
     */
    distinct?: WsUserScalarFieldEnum | WsUserScalarFieldEnum[]
  }

  /**
   * WsUser findFirstOrThrow
   */
  export type WsUserFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the WsUser
     */
    select?: WsUserSelect<ExtArgs> | null
    /**
     * Omit specific fields from the WsUser
     */
    omit?: WsUserOmit<ExtArgs> | null
    /**
     * Filter, which WsUser to fetch.
     */
    where?: WsUserWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of WsUsers to fetch.
     */
    orderBy?: WsUserOrderByWithRelationInput | WsUserOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for WsUsers.
     */
    cursor?: WsUserWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` WsUsers from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` WsUsers.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of WsUsers.
     */
    distinct?: WsUserScalarFieldEnum | WsUserScalarFieldEnum[]
  }

  /**
   * WsUser findMany
   */
  export type WsUserFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the WsUser
     */
    select?: WsUserSelect<ExtArgs> | null
    /**
     * Omit specific fields from the WsUser
     */
    omit?: WsUserOmit<ExtArgs> | null
    /**
     * Filter, which WsUsers to fetch.
     */
    where?: WsUserWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of WsUsers to fetch.
     */
    orderBy?: WsUserOrderByWithRelationInput | WsUserOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing WsUsers.
     */
    cursor?: WsUserWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` WsUsers from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` WsUsers.
     */
    skip?: number
    distinct?: WsUserScalarFieldEnum | WsUserScalarFieldEnum[]
  }

  /**
   * WsUser create
   */
  export type WsUserCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the WsUser
     */
    select?: WsUserSelect<ExtArgs> | null
    /**
     * Omit specific fields from the WsUser
     */
    omit?: WsUserOmit<ExtArgs> | null
    /**
     * The data needed to create a WsUser.
     */
    data: XOR<WsUserCreateInput, WsUserUncheckedCreateInput>
  }

  /**
   * WsUser createMany
   */
  export type WsUserCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many WsUsers.
     */
    data: WsUserCreateManyInput | WsUserCreateManyInput[]
  }

  /**
   * WsUser createManyAndReturn
   */
  export type WsUserCreateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the WsUser
     */
    select?: WsUserSelectCreateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the WsUser
     */
    omit?: WsUserOmit<ExtArgs> | null
    /**
     * The data used to create many WsUsers.
     */
    data: WsUserCreateManyInput | WsUserCreateManyInput[]
  }

  /**
   * WsUser update
   */
  export type WsUserUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the WsUser
     */
    select?: WsUserSelect<ExtArgs> | null
    /**
     * Omit specific fields from the WsUser
     */
    omit?: WsUserOmit<ExtArgs> | null
    /**
     * The data needed to update a WsUser.
     */
    data: XOR<WsUserUpdateInput, WsUserUncheckedUpdateInput>
    /**
     * Choose, which WsUser to update.
     */
    where: WsUserWhereUniqueInput
  }

  /**
   * WsUser updateMany
   */
  export type WsUserUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update WsUsers.
     */
    data: XOR<WsUserUpdateManyMutationInput, WsUserUncheckedUpdateManyInput>
    /**
     * Filter which WsUsers to update
     */
    where?: WsUserWhereInput
    /**
     * Limit how many WsUsers to update.
     */
    limit?: number
  }

  /**
   * WsUser updateManyAndReturn
   */
  export type WsUserUpdateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the WsUser
     */
    select?: WsUserSelectUpdateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the WsUser
     */
    omit?: WsUserOmit<ExtArgs> | null
    /**
     * The data used to update WsUsers.
     */
    data: XOR<WsUserUpdateManyMutationInput, WsUserUncheckedUpdateManyInput>
    /**
     * Filter which WsUsers to update
     */
    where?: WsUserWhereInput
    /**
     * Limit how many WsUsers to update.
     */
    limit?: number
  }

  /**
   * WsUser upsert
   */
  export type WsUserUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the WsUser
     */
    select?: WsUserSelect<ExtArgs> | null
    /**
     * Omit specific fields from the WsUser
     */
    omit?: WsUserOmit<ExtArgs> | null
    /**
     * The filter to search for the WsUser to update in case it exists.
     */
    where: WsUserWhereUniqueInput
    /**
     * In case the WsUser found by the `where` argument doesn't exist, create a new WsUser with this data.
     */
    create: XOR<WsUserCreateInput, WsUserUncheckedCreateInput>
    /**
     * In case the WsUser was found with the provided `where` argument, update it with this data.
     */
    update: XOR<WsUserUpdateInput, WsUserUncheckedUpdateInput>
  }

  /**
   * WsUser delete
   */
  export type WsUserDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the WsUser
     */
    select?: WsUserSelect<ExtArgs> | null
    /**
     * Omit specific fields from the WsUser
     */
    omit?: WsUserOmit<ExtArgs> | null
    /**
     * Filter which WsUser to delete.
     */
    where: WsUserWhereUniqueInput
  }

  /**
   * WsUser deleteMany
   */
  export type WsUserDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which WsUsers to delete
     */
    where?: WsUserWhereInput
    /**
     * Limit how many WsUsers to delete.
     */
    limit?: number
  }

  /**
   * WsUser without action
   */
  export type WsUserDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the WsUser
     */
    select?: WsUserSelect<ExtArgs> | null
    /**
     * Omit specific fields from the WsUser
     */
    omit?: WsUserOmit<ExtArgs> | null
  }


  /**
   * Model WsSession
   */

  export type AggregateWsSession = {
    _count: WsSessionCountAggregateOutputType | null
    _min: WsSessionMinAggregateOutputType | null
    _max: WsSessionMaxAggregateOutputType | null
  }

  export type WsSessionMinAggregateOutputType = {
    token: string | null
    userId: string | null
    expiresAt: Date | null
    createdAt: Date | null
  }

  export type WsSessionMaxAggregateOutputType = {
    token: string | null
    userId: string | null
    expiresAt: Date | null
    createdAt: Date | null
  }

  export type WsSessionCountAggregateOutputType = {
    token: number
    userId: number
    expiresAt: number
    createdAt: number
    _all: number
  }


  export type WsSessionMinAggregateInputType = {
    token?: true
    userId?: true
    expiresAt?: true
    createdAt?: true
  }

  export type WsSessionMaxAggregateInputType = {
    token?: true
    userId?: true
    expiresAt?: true
    createdAt?: true
  }

  export type WsSessionCountAggregateInputType = {
    token?: true
    userId?: true
    expiresAt?: true
    createdAt?: true
    _all?: true
  }

  export type WsSessionAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which WsSession to aggregate.
     */
    where?: WsSessionWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of WsSessions to fetch.
     */
    orderBy?: WsSessionOrderByWithRelationInput | WsSessionOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: WsSessionWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` WsSessions from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` WsSessions.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned WsSessions
    **/
    _count?: true | WsSessionCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: WsSessionMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: WsSessionMaxAggregateInputType
  }

  export type GetWsSessionAggregateType<T extends WsSessionAggregateArgs> = {
        [P in keyof T & keyof AggregateWsSession]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateWsSession[P]>
      : GetScalarType<T[P], AggregateWsSession[P]>
  }




  export type WsSessionGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: WsSessionWhereInput
    orderBy?: WsSessionOrderByWithAggregationInput | WsSessionOrderByWithAggregationInput[]
    by: WsSessionScalarFieldEnum[] | WsSessionScalarFieldEnum
    having?: WsSessionScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: WsSessionCountAggregateInputType | true
    _min?: WsSessionMinAggregateInputType
    _max?: WsSessionMaxAggregateInputType
  }

  export type WsSessionGroupByOutputType = {
    token: string
    userId: string
    expiresAt: Date
    createdAt: Date
    _count: WsSessionCountAggregateOutputType | null
    _min: WsSessionMinAggregateOutputType | null
    _max: WsSessionMaxAggregateOutputType | null
  }

  type GetWsSessionGroupByPayload<T extends WsSessionGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<WsSessionGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof WsSessionGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], WsSessionGroupByOutputType[P]>
            : GetScalarType<T[P], WsSessionGroupByOutputType[P]>
        }
      >
    >


  export type WsSessionSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    token?: boolean
    userId?: boolean
    expiresAt?: boolean
    createdAt?: boolean
  }, ExtArgs["result"]["wsSession"]>

  export type WsSessionSelectCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    token?: boolean
    userId?: boolean
    expiresAt?: boolean
    createdAt?: boolean
  }, ExtArgs["result"]["wsSession"]>

  export type WsSessionSelectUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    token?: boolean
    userId?: boolean
    expiresAt?: boolean
    createdAt?: boolean
  }, ExtArgs["result"]["wsSession"]>

  export type WsSessionSelectScalar = {
    token?: boolean
    userId?: boolean
    expiresAt?: boolean
    createdAt?: boolean
  }

  export type WsSessionOmit<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetOmit<"token" | "userId" | "expiresAt" | "createdAt", ExtArgs["result"]["wsSession"]>

  export type $WsSessionPayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "WsSession"
    objects: {}
    scalars: $Extensions.GetPayloadResult<{
      token: string
      userId: string
      expiresAt: Date
      createdAt: Date
    }, ExtArgs["result"]["wsSession"]>
    composites: {}
  }

  type WsSessionGetPayload<S extends boolean | null | undefined | WsSessionDefaultArgs> = $Result.GetResult<Prisma.$WsSessionPayload, S>

  type WsSessionCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> =
    Omit<WsSessionFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
      select?: WsSessionCountAggregateInputType | true
    }

  export interface WsSessionDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['WsSession'], meta: { name: 'WsSession' } }
    /**
     * Find zero or one WsSession that matches the filter.
     * @param {WsSessionFindUniqueArgs} args - Arguments to find a WsSession
     * @example
     * // Get one WsSession
     * const wsSession = await prisma.wsSession.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends WsSessionFindUniqueArgs>(args: SelectSubset<T, WsSessionFindUniqueArgs<ExtArgs>>): Prisma__WsSessionClient<$Result.GetResult<Prisma.$WsSessionPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find one WsSession that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {WsSessionFindUniqueOrThrowArgs} args - Arguments to find a WsSession
     * @example
     * // Get one WsSession
     * const wsSession = await prisma.wsSession.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends WsSessionFindUniqueOrThrowArgs>(args: SelectSubset<T, WsSessionFindUniqueOrThrowArgs<ExtArgs>>): Prisma__WsSessionClient<$Result.GetResult<Prisma.$WsSessionPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first WsSession that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {WsSessionFindFirstArgs} args - Arguments to find a WsSession
     * @example
     * // Get one WsSession
     * const wsSession = await prisma.wsSession.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends WsSessionFindFirstArgs>(args?: SelectSubset<T, WsSessionFindFirstArgs<ExtArgs>>): Prisma__WsSessionClient<$Result.GetResult<Prisma.$WsSessionPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first WsSession that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {WsSessionFindFirstOrThrowArgs} args - Arguments to find a WsSession
     * @example
     * // Get one WsSession
     * const wsSession = await prisma.wsSession.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends WsSessionFindFirstOrThrowArgs>(args?: SelectSubset<T, WsSessionFindFirstOrThrowArgs<ExtArgs>>): Prisma__WsSessionClient<$Result.GetResult<Prisma.$WsSessionPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find zero or more WsSessions that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {WsSessionFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all WsSessions
     * const wsSessions = await prisma.wsSession.findMany()
     * 
     * // Get first 10 WsSessions
     * const wsSessions = await prisma.wsSession.findMany({ take: 10 })
     * 
     * // Only select the `token`
     * const wsSessionWithTokenOnly = await prisma.wsSession.findMany({ select: { token: true } })
     * 
     */
    findMany<T extends WsSessionFindManyArgs>(args?: SelectSubset<T, WsSessionFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$WsSessionPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>

    /**
     * Create a WsSession.
     * @param {WsSessionCreateArgs} args - Arguments to create a WsSession.
     * @example
     * // Create one WsSession
     * const WsSession = await prisma.wsSession.create({
     *   data: {
     *     // ... data to create a WsSession
     *   }
     * })
     * 
     */
    create<T extends WsSessionCreateArgs>(args: SelectSubset<T, WsSessionCreateArgs<ExtArgs>>): Prisma__WsSessionClient<$Result.GetResult<Prisma.$WsSessionPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Create many WsSessions.
     * @param {WsSessionCreateManyArgs} args - Arguments to create many WsSessions.
     * @example
     * // Create many WsSessions
     * const wsSession = await prisma.wsSession.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends WsSessionCreateManyArgs>(args?: SelectSubset<T, WsSessionCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create many WsSessions and returns the data saved in the database.
     * @param {WsSessionCreateManyAndReturnArgs} args - Arguments to create many WsSessions.
     * @example
     * // Create many WsSessions
     * const wsSession = await prisma.wsSession.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Create many WsSessions and only return the `token`
     * const wsSessionWithTokenOnly = await prisma.wsSession.createManyAndReturn({
     *   select: { token: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    createManyAndReturn<T extends WsSessionCreateManyAndReturnArgs>(args?: SelectSubset<T, WsSessionCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$WsSessionPayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>

    /**
     * Delete a WsSession.
     * @param {WsSessionDeleteArgs} args - Arguments to delete one WsSession.
     * @example
     * // Delete one WsSession
     * const WsSession = await prisma.wsSession.delete({
     *   where: {
     *     // ... filter to delete one WsSession
     *   }
     * })
     * 
     */
    delete<T extends WsSessionDeleteArgs>(args: SelectSubset<T, WsSessionDeleteArgs<ExtArgs>>): Prisma__WsSessionClient<$Result.GetResult<Prisma.$WsSessionPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Update one WsSession.
     * @param {WsSessionUpdateArgs} args - Arguments to update one WsSession.
     * @example
     * // Update one WsSession
     * const wsSession = await prisma.wsSession.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends WsSessionUpdateArgs>(args: SelectSubset<T, WsSessionUpdateArgs<ExtArgs>>): Prisma__WsSessionClient<$Result.GetResult<Prisma.$WsSessionPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Delete zero or more WsSessions.
     * @param {WsSessionDeleteManyArgs} args - Arguments to filter WsSessions to delete.
     * @example
     * // Delete a few WsSessions
     * const { count } = await prisma.wsSession.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends WsSessionDeleteManyArgs>(args?: SelectSubset<T, WsSessionDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more WsSessions.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {WsSessionUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many WsSessions
     * const wsSession = await prisma.wsSession.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends WsSessionUpdateManyArgs>(args: SelectSubset<T, WsSessionUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more WsSessions and returns the data updated in the database.
     * @param {WsSessionUpdateManyAndReturnArgs} args - Arguments to update many WsSessions.
     * @example
     * // Update many WsSessions
     * const wsSession = await prisma.wsSession.updateManyAndReturn({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Update zero or more WsSessions and only return the `token`
     * const wsSessionWithTokenOnly = await prisma.wsSession.updateManyAndReturn({
     *   select: { token: true },
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    updateManyAndReturn<T extends WsSessionUpdateManyAndReturnArgs>(args: SelectSubset<T, WsSessionUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$WsSessionPayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>

    /**
     * Create or update one WsSession.
     * @param {WsSessionUpsertArgs} args - Arguments to update or create a WsSession.
     * @example
     * // Update or create a WsSession
     * const wsSession = await prisma.wsSession.upsert({
     *   create: {
     *     // ... data to create a WsSession
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the WsSession we want to update
     *   }
     * })
     */
    upsert<T extends WsSessionUpsertArgs>(args: SelectSubset<T, WsSessionUpsertArgs<ExtArgs>>): Prisma__WsSessionClient<$Result.GetResult<Prisma.$WsSessionPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>


    /**
     * Count the number of WsSessions.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {WsSessionCountArgs} args - Arguments to filter WsSessions to count.
     * @example
     * // Count the number of WsSessions
     * const count = await prisma.wsSession.count({
     *   where: {
     *     // ... the filter for the WsSessions we want to count
     *   }
     * })
    **/
    count<T extends WsSessionCountArgs>(
      args?: Subset<T, WsSessionCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], WsSessionCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a WsSession.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {WsSessionAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
     * @example
     * // Ordered by age ascending
     * // Where email contains prisma.io
     * // Limited to the 10 users
     * const aggregations = await prisma.user.aggregate({
     *   _avg: {
     *     age: true,
     *   },
     *   where: {
     *     email: {
     *       contains: "prisma.io",
     *     },
     *   },
     *   orderBy: {
     *     age: "asc",
     *   },
     *   take: 10,
     * })
    **/
    aggregate<T extends WsSessionAggregateArgs>(args: Subset<T, WsSessionAggregateArgs>): Prisma.PrismaPromise<GetWsSessionAggregateType<T>>

    /**
     * Group by WsSession.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {WsSessionGroupByArgs} args - Group by arguments.
     * @example
     * // Group by city, order by createdAt, get count
     * const result = await prisma.user.groupBy({
     *   by: ['city', 'createdAt'],
     *   orderBy: {
     *     createdAt: true
     *   },
     *   _count: {
     *     _all: true
     *   },
     * })
     * 
    **/
    groupBy<
      T extends WsSessionGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: WsSessionGroupByArgs['orderBy'] }
        : { orderBy?: WsSessionGroupByArgs['orderBy'] },
      OrderFields extends ExcludeUnderscoreKeys<Keys<MaybeTupleToUnion<T['orderBy']>>>,
      ByFields extends MaybeTupleToUnion<T['by']>,
      ByValid extends Has<ByFields, OrderFields>,
      HavingFields extends GetHavingFields<T['having']>,
      HavingValid extends Has<ByFields, HavingFields>,
      ByEmpty extends T['by'] extends never[] ? True : False,
      InputErrors extends ByEmpty extends True
      ? `Error: "by" must not be empty.`
      : HavingValid extends False
      ? {
          [P in HavingFields]: P extends ByFields
            ? never
            : P extends string
            ? `Error: Field "${P}" used in "having" needs to be provided in "by".`
            : [
                Error,
                'Field ',
                P,
                ` in "having" needs to be provided in "by"`,
              ]
        }[HavingFields]
      : 'take' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "take", you also need to provide "orderBy"'
      : 'skip' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "skip", you also need to provide "orderBy"'
      : ByValid extends True
      ? {}
      : {
          [P in OrderFields]: P extends ByFields
            ? never
            : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
        }[OrderFields]
    >(args: SubsetIntersection<T, WsSessionGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetWsSessionGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the WsSession model
   */
  readonly fields: WsSessionFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for WsSession.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__WsSessionClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    /**
     * Attaches callbacks for the resolution and/or rejection of the Promise.
     * @param onfulfilled The callback to execute when the Promise is resolved.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of which ever callback is executed.
     */
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): $Utils.JsPromise<TResult1 | TResult2>
    /**
     * Attaches a callback for only the rejection of the Promise.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of the callback.
     */
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): $Utils.JsPromise<T | TResult>
    /**
     * Attaches a callback that is invoked when the Promise is settled (fulfilled or rejected). The
     * resolved value cannot be modified from the callback.
     * @param onfinally The callback to execute when the Promise is settled (fulfilled or rejected).
     * @returns A Promise for the completion of the callback.
     */
    finally(onfinally?: (() => void) | undefined | null): $Utils.JsPromise<T>
  }




  /**
   * Fields of the WsSession model
   */
  interface WsSessionFieldRefs {
    readonly token: FieldRef<"WsSession", 'String'>
    readonly userId: FieldRef<"WsSession", 'String'>
    readonly expiresAt: FieldRef<"WsSession", 'DateTime'>
    readonly createdAt: FieldRef<"WsSession", 'DateTime'>
  }
    

  // Custom InputTypes
  /**
   * WsSession findUnique
   */
  export type WsSessionFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the WsSession
     */
    select?: WsSessionSelect<ExtArgs> | null
    /**
     * Omit specific fields from the WsSession
     */
    omit?: WsSessionOmit<ExtArgs> | null
    /**
     * Filter, which WsSession to fetch.
     */
    where: WsSessionWhereUniqueInput
  }

  /**
   * WsSession findUniqueOrThrow
   */
  export type WsSessionFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the WsSession
     */
    select?: WsSessionSelect<ExtArgs> | null
    /**
     * Omit specific fields from the WsSession
     */
    omit?: WsSessionOmit<ExtArgs> | null
    /**
     * Filter, which WsSession to fetch.
     */
    where: WsSessionWhereUniqueInput
  }

  /**
   * WsSession findFirst
   */
  export type WsSessionFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the WsSession
     */
    select?: WsSessionSelect<ExtArgs> | null
    /**
     * Omit specific fields from the WsSession
     */
    omit?: WsSessionOmit<ExtArgs> | null
    /**
     * Filter, which WsSession to fetch.
     */
    where?: WsSessionWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of WsSessions to fetch.
     */
    orderBy?: WsSessionOrderByWithRelationInput | WsSessionOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for WsSessions.
     */
    cursor?: WsSessionWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` WsSessions from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` WsSessions.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of WsSessions.
     */
    distinct?: WsSessionScalarFieldEnum | WsSessionScalarFieldEnum[]
  }

  /**
   * WsSession findFirstOrThrow
   */
  export type WsSessionFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the WsSession
     */
    select?: WsSessionSelect<ExtArgs> | null
    /**
     * Omit specific fields from the WsSession
     */
    omit?: WsSessionOmit<ExtArgs> | null
    /**
     * Filter, which WsSession to fetch.
     */
    where?: WsSessionWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of WsSessions to fetch.
     */
    orderBy?: WsSessionOrderByWithRelationInput | WsSessionOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for WsSessions.
     */
    cursor?: WsSessionWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` WsSessions from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` WsSessions.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of WsSessions.
     */
    distinct?: WsSessionScalarFieldEnum | WsSessionScalarFieldEnum[]
  }

  /**
   * WsSession findMany
   */
  export type WsSessionFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the WsSession
     */
    select?: WsSessionSelect<ExtArgs> | null
    /**
     * Omit specific fields from the WsSession
     */
    omit?: WsSessionOmit<ExtArgs> | null
    /**
     * Filter, which WsSessions to fetch.
     */
    where?: WsSessionWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of WsSessions to fetch.
     */
    orderBy?: WsSessionOrderByWithRelationInput | WsSessionOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing WsSessions.
     */
    cursor?: WsSessionWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` WsSessions from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` WsSessions.
     */
    skip?: number
    distinct?: WsSessionScalarFieldEnum | WsSessionScalarFieldEnum[]
  }

  /**
   * WsSession create
   */
  export type WsSessionCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the WsSession
     */
    select?: WsSessionSelect<ExtArgs> | null
    /**
     * Omit specific fields from the WsSession
     */
    omit?: WsSessionOmit<ExtArgs> | null
    /**
     * The data needed to create a WsSession.
     */
    data: XOR<WsSessionCreateInput, WsSessionUncheckedCreateInput>
  }

  /**
   * WsSession createMany
   */
  export type WsSessionCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many WsSessions.
     */
    data: WsSessionCreateManyInput | WsSessionCreateManyInput[]
  }

  /**
   * WsSession createManyAndReturn
   */
  export type WsSessionCreateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the WsSession
     */
    select?: WsSessionSelectCreateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the WsSession
     */
    omit?: WsSessionOmit<ExtArgs> | null
    /**
     * The data used to create many WsSessions.
     */
    data: WsSessionCreateManyInput | WsSessionCreateManyInput[]
  }

  /**
   * WsSession update
   */
  export type WsSessionUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the WsSession
     */
    select?: WsSessionSelect<ExtArgs> | null
    /**
     * Omit specific fields from the WsSession
     */
    omit?: WsSessionOmit<ExtArgs> | null
    /**
     * The data needed to update a WsSession.
     */
    data: XOR<WsSessionUpdateInput, WsSessionUncheckedUpdateInput>
    /**
     * Choose, which WsSession to update.
     */
    where: WsSessionWhereUniqueInput
  }

  /**
   * WsSession updateMany
   */
  export type WsSessionUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update WsSessions.
     */
    data: XOR<WsSessionUpdateManyMutationInput, WsSessionUncheckedUpdateManyInput>
    /**
     * Filter which WsSessions to update
     */
    where?: WsSessionWhereInput
    /**
     * Limit how many WsSessions to update.
     */
    limit?: number
  }

  /**
   * WsSession updateManyAndReturn
   */
  export type WsSessionUpdateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the WsSession
     */
    select?: WsSessionSelectUpdateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the WsSession
     */
    omit?: WsSessionOmit<ExtArgs> | null
    /**
     * The data used to update WsSessions.
     */
    data: XOR<WsSessionUpdateManyMutationInput, WsSessionUncheckedUpdateManyInput>
    /**
     * Filter which WsSessions to update
     */
    where?: WsSessionWhereInput
    /**
     * Limit how many WsSessions to update.
     */
    limit?: number
  }

  /**
   * WsSession upsert
   */
  export type WsSessionUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the WsSession
     */
    select?: WsSessionSelect<ExtArgs> | null
    /**
     * Omit specific fields from the WsSession
     */
    omit?: WsSessionOmit<ExtArgs> | null
    /**
     * The filter to search for the WsSession to update in case it exists.
     */
    where: WsSessionWhereUniqueInput
    /**
     * In case the WsSession found by the `where` argument doesn't exist, create a new WsSession with this data.
     */
    create: XOR<WsSessionCreateInput, WsSessionUncheckedCreateInput>
    /**
     * In case the WsSession was found with the provided `where` argument, update it with this data.
     */
    update: XOR<WsSessionUpdateInput, WsSessionUncheckedUpdateInput>
  }

  /**
   * WsSession delete
   */
  export type WsSessionDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the WsSession
     */
    select?: WsSessionSelect<ExtArgs> | null
    /**
     * Omit specific fields from the WsSession
     */
    omit?: WsSessionOmit<ExtArgs> | null
    /**
     * Filter which WsSession to delete.
     */
    where: WsSessionWhereUniqueInput
  }

  /**
   * WsSession deleteMany
   */
  export type WsSessionDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which WsSessions to delete
     */
    where?: WsSessionWhereInput
    /**
     * Limit how many WsSessions to delete.
     */
    limit?: number
  }

  /**
   * WsSession without action
   */
  export type WsSessionDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the WsSession
     */
    select?: WsSessionSelect<ExtArgs> | null
    /**
     * Omit specific fields from the WsSession
     */
    omit?: WsSessionOmit<ExtArgs> | null
  }


  /**
   * Model WsGhost
   */

  export type AggregateWsGhost = {
    _count: WsGhostCountAggregateOutputType | null
    _avg: WsGhostAvgAggregateOutputType | null
    _sum: WsGhostSumAggregateOutputType | null
    _min: WsGhostMinAggregateOutputType | null
    _max: WsGhostMaxAggregateOutputType | null
  }

  export type WsGhostAvgAggregateOutputType = {
    mmr: number | null
    wins: number | null
    losses: number | null
  }

  export type WsGhostSumAggregateOutputType = {
    mmr: number | null
    wins: number | null
    losses: number | null
  }

  export type WsGhostMinAggregateOutputType = {
    id: string | null
    userId: string | null
    userNick: string | null
    cohort: string | null
    mmr: number | null
    snapshot: string | null
    targeting: string | null
    combatMode: string | null
    rulesVersion: string | null
    wins: number | null
    losses: number | null
    createdAt: Date | null
  }

  export type WsGhostMaxAggregateOutputType = {
    id: string | null
    userId: string | null
    userNick: string | null
    cohort: string | null
    mmr: number | null
    snapshot: string | null
    targeting: string | null
    combatMode: string | null
    rulesVersion: string | null
    wins: number | null
    losses: number | null
    createdAt: Date | null
  }

  export type WsGhostCountAggregateOutputType = {
    id: number
    userId: number
    userNick: number
    cohort: number
    mmr: number
    snapshot: number
    targeting: number
    combatMode: number
    rulesVersion: number
    wins: number
    losses: number
    createdAt: number
    _all: number
  }


  export type WsGhostAvgAggregateInputType = {
    mmr?: true
    wins?: true
    losses?: true
  }

  export type WsGhostSumAggregateInputType = {
    mmr?: true
    wins?: true
    losses?: true
  }

  export type WsGhostMinAggregateInputType = {
    id?: true
    userId?: true
    userNick?: true
    cohort?: true
    mmr?: true
    snapshot?: true
    targeting?: true
    combatMode?: true
    rulesVersion?: true
    wins?: true
    losses?: true
    createdAt?: true
  }

  export type WsGhostMaxAggregateInputType = {
    id?: true
    userId?: true
    userNick?: true
    cohort?: true
    mmr?: true
    snapshot?: true
    targeting?: true
    combatMode?: true
    rulesVersion?: true
    wins?: true
    losses?: true
    createdAt?: true
  }

  export type WsGhostCountAggregateInputType = {
    id?: true
    userId?: true
    userNick?: true
    cohort?: true
    mmr?: true
    snapshot?: true
    targeting?: true
    combatMode?: true
    rulesVersion?: true
    wins?: true
    losses?: true
    createdAt?: true
    _all?: true
  }

  export type WsGhostAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which WsGhost to aggregate.
     */
    where?: WsGhostWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of WsGhosts to fetch.
     */
    orderBy?: WsGhostOrderByWithRelationInput | WsGhostOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: WsGhostWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` WsGhosts from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` WsGhosts.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned WsGhosts
    **/
    _count?: true | WsGhostCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to average
    **/
    _avg?: WsGhostAvgAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to sum
    **/
    _sum?: WsGhostSumAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: WsGhostMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: WsGhostMaxAggregateInputType
  }

  export type GetWsGhostAggregateType<T extends WsGhostAggregateArgs> = {
        [P in keyof T & keyof AggregateWsGhost]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateWsGhost[P]>
      : GetScalarType<T[P], AggregateWsGhost[P]>
  }




  export type WsGhostGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: WsGhostWhereInput
    orderBy?: WsGhostOrderByWithAggregationInput | WsGhostOrderByWithAggregationInput[]
    by: WsGhostScalarFieldEnum[] | WsGhostScalarFieldEnum
    having?: WsGhostScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: WsGhostCountAggregateInputType | true
    _avg?: WsGhostAvgAggregateInputType
    _sum?: WsGhostSumAggregateInputType
    _min?: WsGhostMinAggregateInputType
    _max?: WsGhostMaxAggregateInputType
  }

  export type WsGhostGroupByOutputType = {
    id: string
    userId: string
    userNick: string
    cohort: string
    mmr: number
    snapshot: string
    targeting: string
    combatMode: string
    rulesVersion: string
    wins: number
    losses: number
    createdAt: Date
    _count: WsGhostCountAggregateOutputType | null
    _avg: WsGhostAvgAggregateOutputType | null
    _sum: WsGhostSumAggregateOutputType | null
    _min: WsGhostMinAggregateOutputType | null
    _max: WsGhostMaxAggregateOutputType | null
  }

  type GetWsGhostGroupByPayload<T extends WsGhostGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<WsGhostGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof WsGhostGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], WsGhostGroupByOutputType[P]>
            : GetScalarType<T[P], WsGhostGroupByOutputType[P]>
        }
      >
    >


  export type WsGhostSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    userId?: boolean
    userNick?: boolean
    cohort?: boolean
    mmr?: boolean
    snapshot?: boolean
    targeting?: boolean
    combatMode?: boolean
    rulesVersion?: boolean
    wins?: boolean
    losses?: boolean
    createdAt?: boolean
  }, ExtArgs["result"]["wsGhost"]>

  export type WsGhostSelectCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    userId?: boolean
    userNick?: boolean
    cohort?: boolean
    mmr?: boolean
    snapshot?: boolean
    targeting?: boolean
    combatMode?: boolean
    rulesVersion?: boolean
    wins?: boolean
    losses?: boolean
    createdAt?: boolean
  }, ExtArgs["result"]["wsGhost"]>

  export type WsGhostSelectUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    userId?: boolean
    userNick?: boolean
    cohort?: boolean
    mmr?: boolean
    snapshot?: boolean
    targeting?: boolean
    combatMode?: boolean
    rulesVersion?: boolean
    wins?: boolean
    losses?: boolean
    createdAt?: boolean
  }, ExtArgs["result"]["wsGhost"]>

  export type WsGhostSelectScalar = {
    id?: boolean
    userId?: boolean
    userNick?: boolean
    cohort?: boolean
    mmr?: boolean
    snapshot?: boolean
    targeting?: boolean
    combatMode?: boolean
    rulesVersion?: boolean
    wins?: boolean
    losses?: boolean
    createdAt?: boolean
  }

  export type WsGhostOmit<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetOmit<"id" | "userId" | "userNick" | "cohort" | "mmr" | "snapshot" | "targeting" | "combatMode" | "rulesVersion" | "wins" | "losses" | "createdAt", ExtArgs["result"]["wsGhost"]>

  export type $WsGhostPayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "WsGhost"
    objects: {}
    scalars: $Extensions.GetPayloadResult<{
      id: string
      userId: string
      userNick: string
      cohort: string
      mmr: number
      snapshot: string
      targeting: string
      combatMode: string
      rulesVersion: string
      wins: number
      losses: number
      createdAt: Date
    }, ExtArgs["result"]["wsGhost"]>
    composites: {}
  }

  type WsGhostGetPayload<S extends boolean | null | undefined | WsGhostDefaultArgs> = $Result.GetResult<Prisma.$WsGhostPayload, S>

  type WsGhostCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> =
    Omit<WsGhostFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
      select?: WsGhostCountAggregateInputType | true
    }

  export interface WsGhostDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['WsGhost'], meta: { name: 'WsGhost' } }
    /**
     * Find zero or one WsGhost that matches the filter.
     * @param {WsGhostFindUniqueArgs} args - Arguments to find a WsGhost
     * @example
     * // Get one WsGhost
     * const wsGhost = await prisma.wsGhost.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends WsGhostFindUniqueArgs>(args: SelectSubset<T, WsGhostFindUniqueArgs<ExtArgs>>): Prisma__WsGhostClient<$Result.GetResult<Prisma.$WsGhostPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find one WsGhost that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {WsGhostFindUniqueOrThrowArgs} args - Arguments to find a WsGhost
     * @example
     * // Get one WsGhost
     * const wsGhost = await prisma.wsGhost.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends WsGhostFindUniqueOrThrowArgs>(args: SelectSubset<T, WsGhostFindUniqueOrThrowArgs<ExtArgs>>): Prisma__WsGhostClient<$Result.GetResult<Prisma.$WsGhostPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first WsGhost that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {WsGhostFindFirstArgs} args - Arguments to find a WsGhost
     * @example
     * // Get one WsGhost
     * const wsGhost = await prisma.wsGhost.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends WsGhostFindFirstArgs>(args?: SelectSubset<T, WsGhostFindFirstArgs<ExtArgs>>): Prisma__WsGhostClient<$Result.GetResult<Prisma.$WsGhostPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first WsGhost that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {WsGhostFindFirstOrThrowArgs} args - Arguments to find a WsGhost
     * @example
     * // Get one WsGhost
     * const wsGhost = await prisma.wsGhost.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends WsGhostFindFirstOrThrowArgs>(args?: SelectSubset<T, WsGhostFindFirstOrThrowArgs<ExtArgs>>): Prisma__WsGhostClient<$Result.GetResult<Prisma.$WsGhostPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find zero or more WsGhosts that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {WsGhostFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all WsGhosts
     * const wsGhosts = await prisma.wsGhost.findMany()
     * 
     * // Get first 10 WsGhosts
     * const wsGhosts = await prisma.wsGhost.findMany({ take: 10 })
     * 
     * // Only select the `id`
     * const wsGhostWithIdOnly = await prisma.wsGhost.findMany({ select: { id: true } })
     * 
     */
    findMany<T extends WsGhostFindManyArgs>(args?: SelectSubset<T, WsGhostFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$WsGhostPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>

    /**
     * Create a WsGhost.
     * @param {WsGhostCreateArgs} args - Arguments to create a WsGhost.
     * @example
     * // Create one WsGhost
     * const WsGhost = await prisma.wsGhost.create({
     *   data: {
     *     // ... data to create a WsGhost
     *   }
     * })
     * 
     */
    create<T extends WsGhostCreateArgs>(args: SelectSubset<T, WsGhostCreateArgs<ExtArgs>>): Prisma__WsGhostClient<$Result.GetResult<Prisma.$WsGhostPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Create many WsGhosts.
     * @param {WsGhostCreateManyArgs} args - Arguments to create many WsGhosts.
     * @example
     * // Create many WsGhosts
     * const wsGhost = await prisma.wsGhost.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends WsGhostCreateManyArgs>(args?: SelectSubset<T, WsGhostCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create many WsGhosts and returns the data saved in the database.
     * @param {WsGhostCreateManyAndReturnArgs} args - Arguments to create many WsGhosts.
     * @example
     * // Create many WsGhosts
     * const wsGhost = await prisma.wsGhost.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Create many WsGhosts and only return the `id`
     * const wsGhostWithIdOnly = await prisma.wsGhost.createManyAndReturn({
     *   select: { id: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    createManyAndReturn<T extends WsGhostCreateManyAndReturnArgs>(args?: SelectSubset<T, WsGhostCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$WsGhostPayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>

    /**
     * Delete a WsGhost.
     * @param {WsGhostDeleteArgs} args - Arguments to delete one WsGhost.
     * @example
     * // Delete one WsGhost
     * const WsGhost = await prisma.wsGhost.delete({
     *   where: {
     *     // ... filter to delete one WsGhost
     *   }
     * })
     * 
     */
    delete<T extends WsGhostDeleteArgs>(args: SelectSubset<T, WsGhostDeleteArgs<ExtArgs>>): Prisma__WsGhostClient<$Result.GetResult<Prisma.$WsGhostPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Update one WsGhost.
     * @param {WsGhostUpdateArgs} args - Arguments to update one WsGhost.
     * @example
     * // Update one WsGhost
     * const wsGhost = await prisma.wsGhost.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends WsGhostUpdateArgs>(args: SelectSubset<T, WsGhostUpdateArgs<ExtArgs>>): Prisma__WsGhostClient<$Result.GetResult<Prisma.$WsGhostPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Delete zero or more WsGhosts.
     * @param {WsGhostDeleteManyArgs} args - Arguments to filter WsGhosts to delete.
     * @example
     * // Delete a few WsGhosts
     * const { count } = await prisma.wsGhost.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends WsGhostDeleteManyArgs>(args?: SelectSubset<T, WsGhostDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more WsGhosts.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {WsGhostUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many WsGhosts
     * const wsGhost = await prisma.wsGhost.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends WsGhostUpdateManyArgs>(args: SelectSubset<T, WsGhostUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more WsGhosts and returns the data updated in the database.
     * @param {WsGhostUpdateManyAndReturnArgs} args - Arguments to update many WsGhosts.
     * @example
     * // Update many WsGhosts
     * const wsGhost = await prisma.wsGhost.updateManyAndReturn({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Update zero or more WsGhosts and only return the `id`
     * const wsGhostWithIdOnly = await prisma.wsGhost.updateManyAndReturn({
     *   select: { id: true },
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    updateManyAndReturn<T extends WsGhostUpdateManyAndReturnArgs>(args: SelectSubset<T, WsGhostUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$WsGhostPayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>

    /**
     * Create or update one WsGhost.
     * @param {WsGhostUpsertArgs} args - Arguments to update or create a WsGhost.
     * @example
     * // Update or create a WsGhost
     * const wsGhost = await prisma.wsGhost.upsert({
     *   create: {
     *     // ... data to create a WsGhost
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the WsGhost we want to update
     *   }
     * })
     */
    upsert<T extends WsGhostUpsertArgs>(args: SelectSubset<T, WsGhostUpsertArgs<ExtArgs>>): Prisma__WsGhostClient<$Result.GetResult<Prisma.$WsGhostPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>


    /**
     * Count the number of WsGhosts.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {WsGhostCountArgs} args - Arguments to filter WsGhosts to count.
     * @example
     * // Count the number of WsGhosts
     * const count = await prisma.wsGhost.count({
     *   where: {
     *     // ... the filter for the WsGhosts we want to count
     *   }
     * })
    **/
    count<T extends WsGhostCountArgs>(
      args?: Subset<T, WsGhostCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], WsGhostCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a WsGhost.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {WsGhostAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
     * @example
     * // Ordered by age ascending
     * // Where email contains prisma.io
     * // Limited to the 10 users
     * const aggregations = await prisma.user.aggregate({
     *   _avg: {
     *     age: true,
     *   },
     *   where: {
     *     email: {
     *       contains: "prisma.io",
     *     },
     *   },
     *   orderBy: {
     *     age: "asc",
     *   },
     *   take: 10,
     * })
    **/
    aggregate<T extends WsGhostAggregateArgs>(args: Subset<T, WsGhostAggregateArgs>): Prisma.PrismaPromise<GetWsGhostAggregateType<T>>

    /**
     * Group by WsGhost.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {WsGhostGroupByArgs} args - Group by arguments.
     * @example
     * // Group by city, order by createdAt, get count
     * const result = await prisma.user.groupBy({
     *   by: ['city', 'createdAt'],
     *   orderBy: {
     *     createdAt: true
     *   },
     *   _count: {
     *     _all: true
     *   },
     * })
     * 
    **/
    groupBy<
      T extends WsGhostGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: WsGhostGroupByArgs['orderBy'] }
        : { orderBy?: WsGhostGroupByArgs['orderBy'] },
      OrderFields extends ExcludeUnderscoreKeys<Keys<MaybeTupleToUnion<T['orderBy']>>>,
      ByFields extends MaybeTupleToUnion<T['by']>,
      ByValid extends Has<ByFields, OrderFields>,
      HavingFields extends GetHavingFields<T['having']>,
      HavingValid extends Has<ByFields, HavingFields>,
      ByEmpty extends T['by'] extends never[] ? True : False,
      InputErrors extends ByEmpty extends True
      ? `Error: "by" must not be empty.`
      : HavingValid extends False
      ? {
          [P in HavingFields]: P extends ByFields
            ? never
            : P extends string
            ? `Error: Field "${P}" used in "having" needs to be provided in "by".`
            : [
                Error,
                'Field ',
                P,
                ` in "having" needs to be provided in "by"`,
              ]
        }[HavingFields]
      : 'take' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "take", you also need to provide "orderBy"'
      : 'skip' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "skip", you also need to provide "orderBy"'
      : ByValid extends True
      ? {}
      : {
          [P in OrderFields]: P extends ByFields
            ? never
            : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
        }[OrderFields]
    >(args: SubsetIntersection<T, WsGhostGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetWsGhostGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the WsGhost model
   */
  readonly fields: WsGhostFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for WsGhost.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__WsGhostClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    /**
     * Attaches callbacks for the resolution and/or rejection of the Promise.
     * @param onfulfilled The callback to execute when the Promise is resolved.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of which ever callback is executed.
     */
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): $Utils.JsPromise<TResult1 | TResult2>
    /**
     * Attaches a callback for only the rejection of the Promise.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of the callback.
     */
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): $Utils.JsPromise<T | TResult>
    /**
     * Attaches a callback that is invoked when the Promise is settled (fulfilled or rejected). The
     * resolved value cannot be modified from the callback.
     * @param onfinally The callback to execute when the Promise is settled (fulfilled or rejected).
     * @returns A Promise for the completion of the callback.
     */
    finally(onfinally?: (() => void) | undefined | null): $Utils.JsPromise<T>
  }




  /**
   * Fields of the WsGhost model
   */
  interface WsGhostFieldRefs {
    readonly id: FieldRef<"WsGhost", 'String'>
    readonly userId: FieldRef<"WsGhost", 'String'>
    readonly userNick: FieldRef<"WsGhost", 'String'>
    readonly cohort: FieldRef<"WsGhost", 'String'>
    readonly mmr: FieldRef<"WsGhost", 'Int'>
    readonly snapshot: FieldRef<"WsGhost", 'String'>
    readonly targeting: FieldRef<"WsGhost", 'String'>
    readonly combatMode: FieldRef<"WsGhost", 'String'>
    readonly rulesVersion: FieldRef<"WsGhost", 'String'>
    readonly wins: FieldRef<"WsGhost", 'Int'>
    readonly losses: FieldRef<"WsGhost", 'Int'>
    readonly createdAt: FieldRef<"WsGhost", 'DateTime'>
  }
    

  // Custom InputTypes
  /**
   * WsGhost findUnique
   */
  export type WsGhostFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the WsGhost
     */
    select?: WsGhostSelect<ExtArgs> | null
    /**
     * Omit specific fields from the WsGhost
     */
    omit?: WsGhostOmit<ExtArgs> | null
    /**
     * Filter, which WsGhost to fetch.
     */
    where: WsGhostWhereUniqueInput
  }

  /**
   * WsGhost findUniqueOrThrow
   */
  export type WsGhostFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the WsGhost
     */
    select?: WsGhostSelect<ExtArgs> | null
    /**
     * Omit specific fields from the WsGhost
     */
    omit?: WsGhostOmit<ExtArgs> | null
    /**
     * Filter, which WsGhost to fetch.
     */
    where: WsGhostWhereUniqueInput
  }

  /**
   * WsGhost findFirst
   */
  export type WsGhostFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the WsGhost
     */
    select?: WsGhostSelect<ExtArgs> | null
    /**
     * Omit specific fields from the WsGhost
     */
    omit?: WsGhostOmit<ExtArgs> | null
    /**
     * Filter, which WsGhost to fetch.
     */
    where?: WsGhostWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of WsGhosts to fetch.
     */
    orderBy?: WsGhostOrderByWithRelationInput | WsGhostOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for WsGhosts.
     */
    cursor?: WsGhostWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` WsGhosts from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` WsGhosts.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of WsGhosts.
     */
    distinct?: WsGhostScalarFieldEnum | WsGhostScalarFieldEnum[]
  }

  /**
   * WsGhost findFirstOrThrow
   */
  export type WsGhostFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the WsGhost
     */
    select?: WsGhostSelect<ExtArgs> | null
    /**
     * Omit specific fields from the WsGhost
     */
    omit?: WsGhostOmit<ExtArgs> | null
    /**
     * Filter, which WsGhost to fetch.
     */
    where?: WsGhostWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of WsGhosts to fetch.
     */
    orderBy?: WsGhostOrderByWithRelationInput | WsGhostOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for WsGhosts.
     */
    cursor?: WsGhostWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` WsGhosts from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` WsGhosts.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of WsGhosts.
     */
    distinct?: WsGhostScalarFieldEnum | WsGhostScalarFieldEnum[]
  }

  /**
   * WsGhost findMany
   */
  export type WsGhostFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the WsGhost
     */
    select?: WsGhostSelect<ExtArgs> | null
    /**
     * Omit specific fields from the WsGhost
     */
    omit?: WsGhostOmit<ExtArgs> | null
    /**
     * Filter, which WsGhosts to fetch.
     */
    where?: WsGhostWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of WsGhosts to fetch.
     */
    orderBy?: WsGhostOrderByWithRelationInput | WsGhostOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing WsGhosts.
     */
    cursor?: WsGhostWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` WsGhosts from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` WsGhosts.
     */
    skip?: number
    distinct?: WsGhostScalarFieldEnum | WsGhostScalarFieldEnum[]
  }

  /**
   * WsGhost create
   */
  export type WsGhostCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the WsGhost
     */
    select?: WsGhostSelect<ExtArgs> | null
    /**
     * Omit specific fields from the WsGhost
     */
    omit?: WsGhostOmit<ExtArgs> | null
    /**
     * The data needed to create a WsGhost.
     */
    data: XOR<WsGhostCreateInput, WsGhostUncheckedCreateInput>
  }

  /**
   * WsGhost createMany
   */
  export type WsGhostCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many WsGhosts.
     */
    data: WsGhostCreateManyInput | WsGhostCreateManyInput[]
  }

  /**
   * WsGhost createManyAndReturn
   */
  export type WsGhostCreateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the WsGhost
     */
    select?: WsGhostSelectCreateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the WsGhost
     */
    omit?: WsGhostOmit<ExtArgs> | null
    /**
     * The data used to create many WsGhosts.
     */
    data: WsGhostCreateManyInput | WsGhostCreateManyInput[]
  }

  /**
   * WsGhost update
   */
  export type WsGhostUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the WsGhost
     */
    select?: WsGhostSelect<ExtArgs> | null
    /**
     * Omit specific fields from the WsGhost
     */
    omit?: WsGhostOmit<ExtArgs> | null
    /**
     * The data needed to update a WsGhost.
     */
    data: XOR<WsGhostUpdateInput, WsGhostUncheckedUpdateInput>
    /**
     * Choose, which WsGhost to update.
     */
    where: WsGhostWhereUniqueInput
  }

  /**
   * WsGhost updateMany
   */
  export type WsGhostUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update WsGhosts.
     */
    data: XOR<WsGhostUpdateManyMutationInput, WsGhostUncheckedUpdateManyInput>
    /**
     * Filter which WsGhosts to update
     */
    where?: WsGhostWhereInput
    /**
     * Limit how many WsGhosts to update.
     */
    limit?: number
  }

  /**
   * WsGhost updateManyAndReturn
   */
  export type WsGhostUpdateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the WsGhost
     */
    select?: WsGhostSelectUpdateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the WsGhost
     */
    omit?: WsGhostOmit<ExtArgs> | null
    /**
     * The data used to update WsGhosts.
     */
    data: XOR<WsGhostUpdateManyMutationInput, WsGhostUncheckedUpdateManyInput>
    /**
     * Filter which WsGhosts to update
     */
    where?: WsGhostWhereInput
    /**
     * Limit how many WsGhosts to update.
     */
    limit?: number
  }

  /**
   * WsGhost upsert
   */
  export type WsGhostUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the WsGhost
     */
    select?: WsGhostSelect<ExtArgs> | null
    /**
     * Omit specific fields from the WsGhost
     */
    omit?: WsGhostOmit<ExtArgs> | null
    /**
     * The filter to search for the WsGhost to update in case it exists.
     */
    where: WsGhostWhereUniqueInput
    /**
     * In case the WsGhost found by the `where` argument doesn't exist, create a new WsGhost with this data.
     */
    create: XOR<WsGhostCreateInput, WsGhostUncheckedCreateInput>
    /**
     * In case the WsGhost was found with the provided `where` argument, update it with this data.
     */
    update: XOR<WsGhostUpdateInput, WsGhostUncheckedUpdateInput>
  }

  /**
   * WsGhost delete
   */
  export type WsGhostDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the WsGhost
     */
    select?: WsGhostSelect<ExtArgs> | null
    /**
     * Omit specific fields from the WsGhost
     */
    omit?: WsGhostOmit<ExtArgs> | null
    /**
     * Filter which WsGhost to delete.
     */
    where: WsGhostWhereUniqueInput
  }

  /**
   * WsGhost deleteMany
   */
  export type WsGhostDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which WsGhosts to delete
     */
    where?: WsGhostWhereInput
    /**
     * Limit how many WsGhosts to delete.
     */
    limit?: number
  }

  /**
   * WsGhost without action
   */
  export type WsGhostDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the WsGhost
     */
    select?: WsGhostSelect<ExtArgs> | null
    /**
     * Omit specific fields from the WsGhost
     */
    omit?: WsGhostOmit<ExtArgs> | null
  }


  /**
   * Model WsLadder
   */

  export type AggregateWsLadder = {
    _count: WsLadderCountAggregateOutputType | null
    _avg: WsLadderAvgAggregateOutputType | null
    _sum: WsLadderSumAggregateOutputType | null
    _min: WsLadderMinAggregateOutputType | null
    _max: WsLadderMaxAggregateOutputType | null
  }

  export type WsLadderAvgAggregateOutputType = {
    trophies: number | null
    score: number | null
    wins: number | null
    hunts: number | null
  }

  export type WsLadderSumAggregateOutputType = {
    trophies: number | null
    score: number | null
    wins: number | null
    hunts: number | null
  }

  export type WsLadderMinAggregateOutputType = {
    userId: string | null
    cohort: string | null
    nick: string | null
    trophies: number | null
    score: number | null
    wins: number | null
    hunts: number | null
    updatedAt: Date | null
  }

  export type WsLadderMaxAggregateOutputType = {
    userId: string | null
    cohort: string | null
    nick: string | null
    trophies: number | null
    score: number | null
    wins: number | null
    hunts: number | null
    updatedAt: Date | null
  }

  export type WsLadderCountAggregateOutputType = {
    userId: number
    cohort: number
    nick: number
    trophies: number
    score: number
    wins: number
    hunts: number
    updatedAt: number
    _all: number
  }


  export type WsLadderAvgAggregateInputType = {
    trophies?: true
    score?: true
    wins?: true
    hunts?: true
  }

  export type WsLadderSumAggregateInputType = {
    trophies?: true
    score?: true
    wins?: true
    hunts?: true
  }

  export type WsLadderMinAggregateInputType = {
    userId?: true
    cohort?: true
    nick?: true
    trophies?: true
    score?: true
    wins?: true
    hunts?: true
    updatedAt?: true
  }

  export type WsLadderMaxAggregateInputType = {
    userId?: true
    cohort?: true
    nick?: true
    trophies?: true
    score?: true
    wins?: true
    hunts?: true
    updatedAt?: true
  }

  export type WsLadderCountAggregateInputType = {
    userId?: true
    cohort?: true
    nick?: true
    trophies?: true
    score?: true
    wins?: true
    hunts?: true
    updatedAt?: true
    _all?: true
  }

  export type WsLadderAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which WsLadder to aggregate.
     */
    where?: WsLadderWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of WsLadders to fetch.
     */
    orderBy?: WsLadderOrderByWithRelationInput | WsLadderOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: WsLadderWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` WsLadders from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` WsLadders.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned WsLadders
    **/
    _count?: true | WsLadderCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to average
    **/
    _avg?: WsLadderAvgAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to sum
    **/
    _sum?: WsLadderSumAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: WsLadderMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: WsLadderMaxAggregateInputType
  }

  export type GetWsLadderAggregateType<T extends WsLadderAggregateArgs> = {
        [P in keyof T & keyof AggregateWsLadder]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateWsLadder[P]>
      : GetScalarType<T[P], AggregateWsLadder[P]>
  }




  export type WsLadderGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: WsLadderWhereInput
    orderBy?: WsLadderOrderByWithAggregationInput | WsLadderOrderByWithAggregationInput[]
    by: WsLadderScalarFieldEnum[] | WsLadderScalarFieldEnum
    having?: WsLadderScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: WsLadderCountAggregateInputType | true
    _avg?: WsLadderAvgAggregateInputType
    _sum?: WsLadderSumAggregateInputType
    _min?: WsLadderMinAggregateInputType
    _max?: WsLadderMaxAggregateInputType
  }

  export type WsLadderGroupByOutputType = {
    userId: string
    cohort: string
    nick: string
    trophies: number
    score: number
    wins: number
    hunts: number
    updatedAt: Date
    _count: WsLadderCountAggregateOutputType | null
    _avg: WsLadderAvgAggregateOutputType | null
    _sum: WsLadderSumAggregateOutputType | null
    _min: WsLadderMinAggregateOutputType | null
    _max: WsLadderMaxAggregateOutputType | null
  }

  type GetWsLadderGroupByPayload<T extends WsLadderGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<WsLadderGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof WsLadderGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], WsLadderGroupByOutputType[P]>
            : GetScalarType<T[P], WsLadderGroupByOutputType[P]>
        }
      >
    >


  export type WsLadderSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    userId?: boolean
    cohort?: boolean
    nick?: boolean
    trophies?: boolean
    score?: boolean
    wins?: boolean
    hunts?: boolean
    updatedAt?: boolean
  }, ExtArgs["result"]["wsLadder"]>

  export type WsLadderSelectCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    userId?: boolean
    cohort?: boolean
    nick?: boolean
    trophies?: boolean
    score?: boolean
    wins?: boolean
    hunts?: boolean
    updatedAt?: boolean
  }, ExtArgs["result"]["wsLadder"]>

  export type WsLadderSelectUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    userId?: boolean
    cohort?: boolean
    nick?: boolean
    trophies?: boolean
    score?: boolean
    wins?: boolean
    hunts?: boolean
    updatedAt?: boolean
  }, ExtArgs["result"]["wsLadder"]>

  export type WsLadderSelectScalar = {
    userId?: boolean
    cohort?: boolean
    nick?: boolean
    trophies?: boolean
    score?: boolean
    wins?: boolean
    hunts?: boolean
    updatedAt?: boolean
  }

  export type WsLadderOmit<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetOmit<"userId" | "cohort" | "nick" | "trophies" | "score" | "wins" | "hunts" | "updatedAt", ExtArgs["result"]["wsLadder"]>

  export type $WsLadderPayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "WsLadder"
    objects: {}
    scalars: $Extensions.GetPayloadResult<{
      userId: string
      cohort: string
      nick: string
      trophies: number
      score: number
      wins: number
      hunts: number
      updatedAt: Date
    }, ExtArgs["result"]["wsLadder"]>
    composites: {}
  }

  type WsLadderGetPayload<S extends boolean | null | undefined | WsLadderDefaultArgs> = $Result.GetResult<Prisma.$WsLadderPayload, S>

  type WsLadderCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> =
    Omit<WsLadderFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
      select?: WsLadderCountAggregateInputType | true
    }

  export interface WsLadderDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['WsLadder'], meta: { name: 'WsLadder' } }
    /**
     * Find zero or one WsLadder that matches the filter.
     * @param {WsLadderFindUniqueArgs} args - Arguments to find a WsLadder
     * @example
     * // Get one WsLadder
     * const wsLadder = await prisma.wsLadder.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends WsLadderFindUniqueArgs>(args: SelectSubset<T, WsLadderFindUniqueArgs<ExtArgs>>): Prisma__WsLadderClient<$Result.GetResult<Prisma.$WsLadderPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find one WsLadder that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {WsLadderFindUniqueOrThrowArgs} args - Arguments to find a WsLadder
     * @example
     * // Get one WsLadder
     * const wsLadder = await prisma.wsLadder.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends WsLadderFindUniqueOrThrowArgs>(args: SelectSubset<T, WsLadderFindUniqueOrThrowArgs<ExtArgs>>): Prisma__WsLadderClient<$Result.GetResult<Prisma.$WsLadderPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first WsLadder that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {WsLadderFindFirstArgs} args - Arguments to find a WsLadder
     * @example
     * // Get one WsLadder
     * const wsLadder = await prisma.wsLadder.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends WsLadderFindFirstArgs>(args?: SelectSubset<T, WsLadderFindFirstArgs<ExtArgs>>): Prisma__WsLadderClient<$Result.GetResult<Prisma.$WsLadderPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first WsLadder that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {WsLadderFindFirstOrThrowArgs} args - Arguments to find a WsLadder
     * @example
     * // Get one WsLadder
     * const wsLadder = await prisma.wsLadder.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends WsLadderFindFirstOrThrowArgs>(args?: SelectSubset<T, WsLadderFindFirstOrThrowArgs<ExtArgs>>): Prisma__WsLadderClient<$Result.GetResult<Prisma.$WsLadderPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find zero or more WsLadders that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {WsLadderFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all WsLadders
     * const wsLadders = await prisma.wsLadder.findMany()
     * 
     * // Get first 10 WsLadders
     * const wsLadders = await prisma.wsLadder.findMany({ take: 10 })
     * 
     * // Only select the `userId`
     * const wsLadderWithUserIdOnly = await prisma.wsLadder.findMany({ select: { userId: true } })
     * 
     */
    findMany<T extends WsLadderFindManyArgs>(args?: SelectSubset<T, WsLadderFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$WsLadderPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>

    /**
     * Create a WsLadder.
     * @param {WsLadderCreateArgs} args - Arguments to create a WsLadder.
     * @example
     * // Create one WsLadder
     * const WsLadder = await prisma.wsLadder.create({
     *   data: {
     *     // ... data to create a WsLadder
     *   }
     * })
     * 
     */
    create<T extends WsLadderCreateArgs>(args: SelectSubset<T, WsLadderCreateArgs<ExtArgs>>): Prisma__WsLadderClient<$Result.GetResult<Prisma.$WsLadderPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Create many WsLadders.
     * @param {WsLadderCreateManyArgs} args - Arguments to create many WsLadders.
     * @example
     * // Create many WsLadders
     * const wsLadder = await prisma.wsLadder.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends WsLadderCreateManyArgs>(args?: SelectSubset<T, WsLadderCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create many WsLadders and returns the data saved in the database.
     * @param {WsLadderCreateManyAndReturnArgs} args - Arguments to create many WsLadders.
     * @example
     * // Create many WsLadders
     * const wsLadder = await prisma.wsLadder.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Create many WsLadders and only return the `userId`
     * const wsLadderWithUserIdOnly = await prisma.wsLadder.createManyAndReturn({
     *   select: { userId: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    createManyAndReturn<T extends WsLadderCreateManyAndReturnArgs>(args?: SelectSubset<T, WsLadderCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$WsLadderPayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>

    /**
     * Delete a WsLadder.
     * @param {WsLadderDeleteArgs} args - Arguments to delete one WsLadder.
     * @example
     * // Delete one WsLadder
     * const WsLadder = await prisma.wsLadder.delete({
     *   where: {
     *     // ... filter to delete one WsLadder
     *   }
     * })
     * 
     */
    delete<T extends WsLadderDeleteArgs>(args: SelectSubset<T, WsLadderDeleteArgs<ExtArgs>>): Prisma__WsLadderClient<$Result.GetResult<Prisma.$WsLadderPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Update one WsLadder.
     * @param {WsLadderUpdateArgs} args - Arguments to update one WsLadder.
     * @example
     * // Update one WsLadder
     * const wsLadder = await prisma.wsLadder.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends WsLadderUpdateArgs>(args: SelectSubset<T, WsLadderUpdateArgs<ExtArgs>>): Prisma__WsLadderClient<$Result.GetResult<Prisma.$WsLadderPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Delete zero or more WsLadders.
     * @param {WsLadderDeleteManyArgs} args - Arguments to filter WsLadders to delete.
     * @example
     * // Delete a few WsLadders
     * const { count } = await prisma.wsLadder.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends WsLadderDeleteManyArgs>(args?: SelectSubset<T, WsLadderDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more WsLadders.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {WsLadderUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many WsLadders
     * const wsLadder = await prisma.wsLadder.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends WsLadderUpdateManyArgs>(args: SelectSubset<T, WsLadderUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more WsLadders and returns the data updated in the database.
     * @param {WsLadderUpdateManyAndReturnArgs} args - Arguments to update many WsLadders.
     * @example
     * // Update many WsLadders
     * const wsLadder = await prisma.wsLadder.updateManyAndReturn({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Update zero or more WsLadders and only return the `userId`
     * const wsLadderWithUserIdOnly = await prisma.wsLadder.updateManyAndReturn({
     *   select: { userId: true },
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    updateManyAndReturn<T extends WsLadderUpdateManyAndReturnArgs>(args: SelectSubset<T, WsLadderUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$WsLadderPayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>

    /**
     * Create or update one WsLadder.
     * @param {WsLadderUpsertArgs} args - Arguments to update or create a WsLadder.
     * @example
     * // Update or create a WsLadder
     * const wsLadder = await prisma.wsLadder.upsert({
     *   create: {
     *     // ... data to create a WsLadder
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the WsLadder we want to update
     *   }
     * })
     */
    upsert<T extends WsLadderUpsertArgs>(args: SelectSubset<T, WsLadderUpsertArgs<ExtArgs>>): Prisma__WsLadderClient<$Result.GetResult<Prisma.$WsLadderPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>


    /**
     * Count the number of WsLadders.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {WsLadderCountArgs} args - Arguments to filter WsLadders to count.
     * @example
     * // Count the number of WsLadders
     * const count = await prisma.wsLadder.count({
     *   where: {
     *     // ... the filter for the WsLadders we want to count
     *   }
     * })
    **/
    count<T extends WsLadderCountArgs>(
      args?: Subset<T, WsLadderCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], WsLadderCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a WsLadder.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {WsLadderAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
     * @example
     * // Ordered by age ascending
     * // Where email contains prisma.io
     * // Limited to the 10 users
     * const aggregations = await prisma.user.aggregate({
     *   _avg: {
     *     age: true,
     *   },
     *   where: {
     *     email: {
     *       contains: "prisma.io",
     *     },
     *   },
     *   orderBy: {
     *     age: "asc",
     *   },
     *   take: 10,
     * })
    **/
    aggregate<T extends WsLadderAggregateArgs>(args: Subset<T, WsLadderAggregateArgs>): Prisma.PrismaPromise<GetWsLadderAggregateType<T>>

    /**
     * Group by WsLadder.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {WsLadderGroupByArgs} args - Group by arguments.
     * @example
     * // Group by city, order by createdAt, get count
     * const result = await prisma.user.groupBy({
     *   by: ['city', 'createdAt'],
     *   orderBy: {
     *     createdAt: true
     *   },
     *   _count: {
     *     _all: true
     *   },
     * })
     * 
    **/
    groupBy<
      T extends WsLadderGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: WsLadderGroupByArgs['orderBy'] }
        : { orderBy?: WsLadderGroupByArgs['orderBy'] },
      OrderFields extends ExcludeUnderscoreKeys<Keys<MaybeTupleToUnion<T['orderBy']>>>,
      ByFields extends MaybeTupleToUnion<T['by']>,
      ByValid extends Has<ByFields, OrderFields>,
      HavingFields extends GetHavingFields<T['having']>,
      HavingValid extends Has<ByFields, HavingFields>,
      ByEmpty extends T['by'] extends never[] ? True : False,
      InputErrors extends ByEmpty extends True
      ? `Error: "by" must not be empty.`
      : HavingValid extends False
      ? {
          [P in HavingFields]: P extends ByFields
            ? never
            : P extends string
            ? `Error: Field "${P}" used in "having" needs to be provided in "by".`
            : [
                Error,
                'Field ',
                P,
                ` in "having" needs to be provided in "by"`,
              ]
        }[HavingFields]
      : 'take' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "take", you also need to provide "orderBy"'
      : 'skip' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "skip", you also need to provide "orderBy"'
      : ByValid extends True
      ? {}
      : {
          [P in OrderFields]: P extends ByFields
            ? never
            : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
        }[OrderFields]
    >(args: SubsetIntersection<T, WsLadderGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetWsLadderGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the WsLadder model
   */
  readonly fields: WsLadderFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for WsLadder.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__WsLadderClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    /**
     * Attaches callbacks for the resolution and/or rejection of the Promise.
     * @param onfulfilled The callback to execute when the Promise is resolved.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of which ever callback is executed.
     */
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): $Utils.JsPromise<TResult1 | TResult2>
    /**
     * Attaches a callback for only the rejection of the Promise.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of the callback.
     */
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): $Utils.JsPromise<T | TResult>
    /**
     * Attaches a callback that is invoked when the Promise is settled (fulfilled or rejected). The
     * resolved value cannot be modified from the callback.
     * @param onfinally The callback to execute when the Promise is settled (fulfilled or rejected).
     * @returns A Promise for the completion of the callback.
     */
    finally(onfinally?: (() => void) | undefined | null): $Utils.JsPromise<T>
  }




  /**
   * Fields of the WsLadder model
   */
  interface WsLadderFieldRefs {
    readonly userId: FieldRef<"WsLadder", 'String'>
    readonly cohort: FieldRef<"WsLadder", 'String'>
    readonly nick: FieldRef<"WsLadder", 'String'>
    readonly trophies: FieldRef<"WsLadder", 'Int'>
    readonly score: FieldRef<"WsLadder", 'Int'>
    readonly wins: FieldRef<"WsLadder", 'Int'>
    readonly hunts: FieldRef<"WsLadder", 'Int'>
    readonly updatedAt: FieldRef<"WsLadder", 'DateTime'>
  }
    

  // Custom InputTypes
  /**
   * WsLadder findUnique
   */
  export type WsLadderFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the WsLadder
     */
    select?: WsLadderSelect<ExtArgs> | null
    /**
     * Omit specific fields from the WsLadder
     */
    omit?: WsLadderOmit<ExtArgs> | null
    /**
     * Filter, which WsLadder to fetch.
     */
    where: WsLadderWhereUniqueInput
  }

  /**
   * WsLadder findUniqueOrThrow
   */
  export type WsLadderFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the WsLadder
     */
    select?: WsLadderSelect<ExtArgs> | null
    /**
     * Omit specific fields from the WsLadder
     */
    omit?: WsLadderOmit<ExtArgs> | null
    /**
     * Filter, which WsLadder to fetch.
     */
    where: WsLadderWhereUniqueInput
  }

  /**
   * WsLadder findFirst
   */
  export type WsLadderFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the WsLadder
     */
    select?: WsLadderSelect<ExtArgs> | null
    /**
     * Omit specific fields from the WsLadder
     */
    omit?: WsLadderOmit<ExtArgs> | null
    /**
     * Filter, which WsLadder to fetch.
     */
    where?: WsLadderWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of WsLadders to fetch.
     */
    orderBy?: WsLadderOrderByWithRelationInput | WsLadderOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for WsLadders.
     */
    cursor?: WsLadderWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` WsLadders from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` WsLadders.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of WsLadders.
     */
    distinct?: WsLadderScalarFieldEnum | WsLadderScalarFieldEnum[]
  }

  /**
   * WsLadder findFirstOrThrow
   */
  export type WsLadderFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the WsLadder
     */
    select?: WsLadderSelect<ExtArgs> | null
    /**
     * Omit specific fields from the WsLadder
     */
    omit?: WsLadderOmit<ExtArgs> | null
    /**
     * Filter, which WsLadder to fetch.
     */
    where?: WsLadderWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of WsLadders to fetch.
     */
    orderBy?: WsLadderOrderByWithRelationInput | WsLadderOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for WsLadders.
     */
    cursor?: WsLadderWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` WsLadders from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` WsLadders.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of WsLadders.
     */
    distinct?: WsLadderScalarFieldEnum | WsLadderScalarFieldEnum[]
  }

  /**
   * WsLadder findMany
   */
  export type WsLadderFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the WsLadder
     */
    select?: WsLadderSelect<ExtArgs> | null
    /**
     * Omit specific fields from the WsLadder
     */
    omit?: WsLadderOmit<ExtArgs> | null
    /**
     * Filter, which WsLadders to fetch.
     */
    where?: WsLadderWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of WsLadders to fetch.
     */
    orderBy?: WsLadderOrderByWithRelationInput | WsLadderOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing WsLadders.
     */
    cursor?: WsLadderWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` WsLadders from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` WsLadders.
     */
    skip?: number
    distinct?: WsLadderScalarFieldEnum | WsLadderScalarFieldEnum[]
  }

  /**
   * WsLadder create
   */
  export type WsLadderCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the WsLadder
     */
    select?: WsLadderSelect<ExtArgs> | null
    /**
     * Omit specific fields from the WsLadder
     */
    omit?: WsLadderOmit<ExtArgs> | null
    /**
     * The data needed to create a WsLadder.
     */
    data: XOR<WsLadderCreateInput, WsLadderUncheckedCreateInput>
  }

  /**
   * WsLadder createMany
   */
  export type WsLadderCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many WsLadders.
     */
    data: WsLadderCreateManyInput | WsLadderCreateManyInput[]
  }

  /**
   * WsLadder createManyAndReturn
   */
  export type WsLadderCreateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the WsLadder
     */
    select?: WsLadderSelectCreateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the WsLadder
     */
    omit?: WsLadderOmit<ExtArgs> | null
    /**
     * The data used to create many WsLadders.
     */
    data: WsLadderCreateManyInput | WsLadderCreateManyInput[]
  }

  /**
   * WsLadder update
   */
  export type WsLadderUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the WsLadder
     */
    select?: WsLadderSelect<ExtArgs> | null
    /**
     * Omit specific fields from the WsLadder
     */
    omit?: WsLadderOmit<ExtArgs> | null
    /**
     * The data needed to update a WsLadder.
     */
    data: XOR<WsLadderUpdateInput, WsLadderUncheckedUpdateInput>
    /**
     * Choose, which WsLadder to update.
     */
    where: WsLadderWhereUniqueInput
  }

  /**
   * WsLadder updateMany
   */
  export type WsLadderUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update WsLadders.
     */
    data: XOR<WsLadderUpdateManyMutationInput, WsLadderUncheckedUpdateManyInput>
    /**
     * Filter which WsLadders to update
     */
    where?: WsLadderWhereInput
    /**
     * Limit how many WsLadders to update.
     */
    limit?: number
  }

  /**
   * WsLadder updateManyAndReturn
   */
  export type WsLadderUpdateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the WsLadder
     */
    select?: WsLadderSelectUpdateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the WsLadder
     */
    omit?: WsLadderOmit<ExtArgs> | null
    /**
     * The data used to update WsLadders.
     */
    data: XOR<WsLadderUpdateManyMutationInput, WsLadderUncheckedUpdateManyInput>
    /**
     * Filter which WsLadders to update
     */
    where?: WsLadderWhereInput
    /**
     * Limit how many WsLadders to update.
     */
    limit?: number
  }

  /**
   * WsLadder upsert
   */
  export type WsLadderUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the WsLadder
     */
    select?: WsLadderSelect<ExtArgs> | null
    /**
     * Omit specific fields from the WsLadder
     */
    omit?: WsLadderOmit<ExtArgs> | null
    /**
     * The filter to search for the WsLadder to update in case it exists.
     */
    where: WsLadderWhereUniqueInput
    /**
     * In case the WsLadder found by the `where` argument doesn't exist, create a new WsLadder with this data.
     */
    create: XOR<WsLadderCreateInput, WsLadderUncheckedCreateInput>
    /**
     * In case the WsLadder was found with the provided `where` argument, update it with this data.
     */
    update: XOR<WsLadderUpdateInput, WsLadderUncheckedUpdateInput>
  }

  /**
   * WsLadder delete
   */
  export type WsLadderDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the WsLadder
     */
    select?: WsLadderSelect<ExtArgs> | null
    /**
     * Omit specific fields from the WsLadder
     */
    omit?: WsLadderOmit<ExtArgs> | null
    /**
     * Filter which WsLadder to delete.
     */
    where: WsLadderWhereUniqueInput
  }

  /**
   * WsLadder deleteMany
   */
  export type WsLadderDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which WsLadders to delete
     */
    where?: WsLadderWhereInput
    /**
     * Limit how many WsLadders to delete.
     */
    limit?: number
  }

  /**
   * WsLadder without action
   */
  export type WsLadderDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the WsLadder
     */
    select?: WsLadderSelect<ExtArgs> | null
    /**
     * Omit specific fields from the WsLadder
     */
    omit?: WsLadderOmit<ExtArgs> | null
  }


  /**
   * Model WsCohort
   */

  export type AggregateWsCohort = {
    _count: WsCohortCountAggregateOutputType | null
    _min: WsCohortMinAggregateOutputType | null
    _max: WsCohortMaxAggregateOutputType | null
  }

  export type WsCohortMinAggregateOutputType = {
    id: string | null
    startsAt: Date | null
    endsAt: Date | null
  }

  export type WsCohortMaxAggregateOutputType = {
    id: string | null
    startsAt: Date | null
    endsAt: Date | null
  }

  export type WsCohortCountAggregateOutputType = {
    id: number
    startsAt: number
    endsAt: number
    _all: number
  }


  export type WsCohortMinAggregateInputType = {
    id?: true
    startsAt?: true
    endsAt?: true
  }

  export type WsCohortMaxAggregateInputType = {
    id?: true
    startsAt?: true
    endsAt?: true
  }

  export type WsCohortCountAggregateInputType = {
    id?: true
    startsAt?: true
    endsAt?: true
    _all?: true
  }

  export type WsCohortAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which WsCohort to aggregate.
     */
    where?: WsCohortWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of WsCohorts to fetch.
     */
    orderBy?: WsCohortOrderByWithRelationInput | WsCohortOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: WsCohortWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` WsCohorts from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` WsCohorts.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned WsCohorts
    **/
    _count?: true | WsCohortCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: WsCohortMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: WsCohortMaxAggregateInputType
  }

  export type GetWsCohortAggregateType<T extends WsCohortAggregateArgs> = {
        [P in keyof T & keyof AggregateWsCohort]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateWsCohort[P]>
      : GetScalarType<T[P], AggregateWsCohort[P]>
  }




  export type WsCohortGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: WsCohortWhereInput
    orderBy?: WsCohortOrderByWithAggregationInput | WsCohortOrderByWithAggregationInput[]
    by: WsCohortScalarFieldEnum[] | WsCohortScalarFieldEnum
    having?: WsCohortScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: WsCohortCountAggregateInputType | true
    _min?: WsCohortMinAggregateInputType
    _max?: WsCohortMaxAggregateInputType
  }

  export type WsCohortGroupByOutputType = {
    id: string
    startsAt: Date
    endsAt: Date
    _count: WsCohortCountAggregateOutputType | null
    _min: WsCohortMinAggregateOutputType | null
    _max: WsCohortMaxAggregateOutputType | null
  }

  type GetWsCohortGroupByPayload<T extends WsCohortGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<WsCohortGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof WsCohortGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], WsCohortGroupByOutputType[P]>
            : GetScalarType<T[P], WsCohortGroupByOutputType[P]>
        }
      >
    >


  export type WsCohortSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    startsAt?: boolean
    endsAt?: boolean
  }, ExtArgs["result"]["wsCohort"]>

  export type WsCohortSelectCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    startsAt?: boolean
    endsAt?: boolean
  }, ExtArgs["result"]["wsCohort"]>

  export type WsCohortSelectUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    startsAt?: boolean
    endsAt?: boolean
  }, ExtArgs["result"]["wsCohort"]>

  export type WsCohortSelectScalar = {
    id?: boolean
    startsAt?: boolean
    endsAt?: boolean
  }

  export type WsCohortOmit<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetOmit<"id" | "startsAt" | "endsAt", ExtArgs["result"]["wsCohort"]>

  export type $WsCohortPayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "WsCohort"
    objects: {}
    scalars: $Extensions.GetPayloadResult<{
      id: string
      startsAt: Date
      endsAt: Date
    }, ExtArgs["result"]["wsCohort"]>
    composites: {}
  }

  type WsCohortGetPayload<S extends boolean | null | undefined | WsCohortDefaultArgs> = $Result.GetResult<Prisma.$WsCohortPayload, S>

  type WsCohortCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> =
    Omit<WsCohortFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
      select?: WsCohortCountAggregateInputType | true
    }

  export interface WsCohortDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['WsCohort'], meta: { name: 'WsCohort' } }
    /**
     * Find zero or one WsCohort that matches the filter.
     * @param {WsCohortFindUniqueArgs} args - Arguments to find a WsCohort
     * @example
     * // Get one WsCohort
     * const wsCohort = await prisma.wsCohort.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends WsCohortFindUniqueArgs>(args: SelectSubset<T, WsCohortFindUniqueArgs<ExtArgs>>): Prisma__WsCohortClient<$Result.GetResult<Prisma.$WsCohortPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find one WsCohort that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {WsCohortFindUniqueOrThrowArgs} args - Arguments to find a WsCohort
     * @example
     * // Get one WsCohort
     * const wsCohort = await prisma.wsCohort.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends WsCohortFindUniqueOrThrowArgs>(args: SelectSubset<T, WsCohortFindUniqueOrThrowArgs<ExtArgs>>): Prisma__WsCohortClient<$Result.GetResult<Prisma.$WsCohortPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first WsCohort that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {WsCohortFindFirstArgs} args - Arguments to find a WsCohort
     * @example
     * // Get one WsCohort
     * const wsCohort = await prisma.wsCohort.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends WsCohortFindFirstArgs>(args?: SelectSubset<T, WsCohortFindFirstArgs<ExtArgs>>): Prisma__WsCohortClient<$Result.GetResult<Prisma.$WsCohortPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first WsCohort that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {WsCohortFindFirstOrThrowArgs} args - Arguments to find a WsCohort
     * @example
     * // Get one WsCohort
     * const wsCohort = await prisma.wsCohort.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends WsCohortFindFirstOrThrowArgs>(args?: SelectSubset<T, WsCohortFindFirstOrThrowArgs<ExtArgs>>): Prisma__WsCohortClient<$Result.GetResult<Prisma.$WsCohortPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find zero or more WsCohorts that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {WsCohortFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all WsCohorts
     * const wsCohorts = await prisma.wsCohort.findMany()
     * 
     * // Get first 10 WsCohorts
     * const wsCohorts = await prisma.wsCohort.findMany({ take: 10 })
     * 
     * // Only select the `id`
     * const wsCohortWithIdOnly = await prisma.wsCohort.findMany({ select: { id: true } })
     * 
     */
    findMany<T extends WsCohortFindManyArgs>(args?: SelectSubset<T, WsCohortFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$WsCohortPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>

    /**
     * Create a WsCohort.
     * @param {WsCohortCreateArgs} args - Arguments to create a WsCohort.
     * @example
     * // Create one WsCohort
     * const WsCohort = await prisma.wsCohort.create({
     *   data: {
     *     // ... data to create a WsCohort
     *   }
     * })
     * 
     */
    create<T extends WsCohortCreateArgs>(args: SelectSubset<T, WsCohortCreateArgs<ExtArgs>>): Prisma__WsCohortClient<$Result.GetResult<Prisma.$WsCohortPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Create many WsCohorts.
     * @param {WsCohortCreateManyArgs} args - Arguments to create many WsCohorts.
     * @example
     * // Create many WsCohorts
     * const wsCohort = await prisma.wsCohort.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends WsCohortCreateManyArgs>(args?: SelectSubset<T, WsCohortCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create many WsCohorts and returns the data saved in the database.
     * @param {WsCohortCreateManyAndReturnArgs} args - Arguments to create many WsCohorts.
     * @example
     * // Create many WsCohorts
     * const wsCohort = await prisma.wsCohort.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Create many WsCohorts and only return the `id`
     * const wsCohortWithIdOnly = await prisma.wsCohort.createManyAndReturn({
     *   select: { id: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    createManyAndReturn<T extends WsCohortCreateManyAndReturnArgs>(args?: SelectSubset<T, WsCohortCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$WsCohortPayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>

    /**
     * Delete a WsCohort.
     * @param {WsCohortDeleteArgs} args - Arguments to delete one WsCohort.
     * @example
     * // Delete one WsCohort
     * const WsCohort = await prisma.wsCohort.delete({
     *   where: {
     *     // ... filter to delete one WsCohort
     *   }
     * })
     * 
     */
    delete<T extends WsCohortDeleteArgs>(args: SelectSubset<T, WsCohortDeleteArgs<ExtArgs>>): Prisma__WsCohortClient<$Result.GetResult<Prisma.$WsCohortPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Update one WsCohort.
     * @param {WsCohortUpdateArgs} args - Arguments to update one WsCohort.
     * @example
     * // Update one WsCohort
     * const wsCohort = await prisma.wsCohort.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends WsCohortUpdateArgs>(args: SelectSubset<T, WsCohortUpdateArgs<ExtArgs>>): Prisma__WsCohortClient<$Result.GetResult<Prisma.$WsCohortPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Delete zero or more WsCohorts.
     * @param {WsCohortDeleteManyArgs} args - Arguments to filter WsCohorts to delete.
     * @example
     * // Delete a few WsCohorts
     * const { count } = await prisma.wsCohort.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends WsCohortDeleteManyArgs>(args?: SelectSubset<T, WsCohortDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more WsCohorts.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {WsCohortUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many WsCohorts
     * const wsCohort = await prisma.wsCohort.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends WsCohortUpdateManyArgs>(args: SelectSubset<T, WsCohortUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more WsCohorts and returns the data updated in the database.
     * @param {WsCohortUpdateManyAndReturnArgs} args - Arguments to update many WsCohorts.
     * @example
     * // Update many WsCohorts
     * const wsCohort = await prisma.wsCohort.updateManyAndReturn({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Update zero or more WsCohorts and only return the `id`
     * const wsCohortWithIdOnly = await prisma.wsCohort.updateManyAndReturn({
     *   select: { id: true },
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    updateManyAndReturn<T extends WsCohortUpdateManyAndReturnArgs>(args: SelectSubset<T, WsCohortUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$WsCohortPayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>

    /**
     * Create or update one WsCohort.
     * @param {WsCohortUpsertArgs} args - Arguments to update or create a WsCohort.
     * @example
     * // Update or create a WsCohort
     * const wsCohort = await prisma.wsCohort.upsert({
     *   create: {
     *     // ... data to create a WsCohort
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the WsCohort we want to update
     *   }
     * })
     */
    upsert<T extends WsCohortUpsertArgs>(args: SelectSubset<T, WsCohortUpsertArgs<ExtArgs>>): Prisma__WsCohortClient<$Result.GetResult<Prisma.$WsCohortPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>


    /**
     * Count the number of WsCohorts.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {WsCohortCountArgs} args - Arguments to filter WsCohorts to count.
     * @example
     * // Count the number of WsCohorts
     * const count = await prisma.wsCohort.count({
     *   where: {
     *     // ... the filter for the WsCohorts we want to count
     *   }
     * })
    **/
    count<T extends WsCohortCountArgs>(
      args?: Subset<T, WsCohortCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], WsCohortCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a WsCohort.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {WsCohortAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
     * @example
     * // Ordered by age ascending
     * // Where email contains prisma.io
     * // Limited to the 10 users
     * const aggregations = await prisma.user.aggregate({
     *   _avg: {
     *     age: true,
     *   },
     *   where: {
     *     email: {
     *       contains: "prisma.io",
     *     },
     *   },
     *   orderBy: {
     *     age: "asc",
     *   },
     *   take: 10,
     * })
    **/
    aggregate<T extends WsCohortAggregateArgs>(args: Subset<T, WsCohortAggregateArgs>): Prisma.PrismaPromise<GetWsCohortAggregateType<T>>

    /**
     * Group by WsCohort.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {WsCohortGroupByArgs} args - Group by arguments.
     * @example
     * // Group by city, order by createdAt, get count
     * const result = await prisma.user.groupBy({
     *   by: ['city', 'createdAt'],
     *   orderBy: {
     *     createdAt: true
     *   },
     *   _count: {
     *     _all: true
     *   },
     * })
     * 
    **/
    groupBy<
      T extends WsCohortGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: WsCohortGroupByArgs['orderBy'] }
        : { orderBy?: WsCohortGroupByArgs['orderBy'] },
      OrderFields extends ExcludeUnderscoreKeys<Keys<MaybeTupleToUnion<T['orderBy']>>>,
      ByFields extends MaybeTupleToUnion<T['by']>,
      ByValid extends Has<ByFields, OrderFields>,
      HavingFields extends GetHavingFields<T['having']>,
      HavingValid extends Has<ByFields, HavingFields>,
      ByEmpty extends T['by'] extends never[] ? True : False,
      InputErrors extends ByEmpty extends True
      ? `Error: "by" must not be empty.`
      : HavingValid extends False
      ? {
          [P in HavingFields]: P extends ByFields
            ? never
            : P extends string
            ? `Error: Field "${P}" used in "having" needs to be provided in "by".`
            : [
                Error,
                'Field ',
                P,
                ` in "having" needs to be provided in "by"`,
              ]
        }[HavingFields]
      : 'take' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "take", you also need to provide "orderBy"'
      : 'skip' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "skip", you also need to provide "orderBy"'
      : ByValid extends True
      ? {}
      : {
          [P in OrderFields]: P extends ByFields
            ? never
            : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
        }[OrderFields]
    >(args: SubsetIntersection<T, WsCohortGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetWsCohortGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the WsCohort model
   */
  readonly fields: WsCohortFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for WsCohort.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__WsCohortClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    /**
     * Attaches callbacks for the resolution and/or rejection of the Promise.
     * @param onfulfilled The callback to execute when the Promise is resolved.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of which ever callback is executed.
     */
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): $Utils.JsPromise<TResult1 | TResult2>
    /**
     * Attaches a callback for only the rejection of the Promise.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of the callback.
     */
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): $Utils.JsPromise<T | TResult>
    /**
     * Attaches a callback that is invoked when the Promise is settled (fulfilled or rejected). The
     * resolved value cannot be modified from the callback.
     * @param onfinally The callback to execute when the Promise is settled (fulfilled or rejected).
     * @returns A Promise for the completion of the callback.
     */
    finally(onfinally?: (() => void) | undefined | null): $Utils.JsPromise<T>
  }




  /**
   * Fields of the WsCohort model
   */
  interface WsCohortFieldRefs {
    readonly id: FieldRef<"WsCohort", 'String'>
    readonly startsAt: FieldRef<"WsCohort", 'DateTime'>
    readonly endsAt: FieldRef<"WsCohort", 'DateTime'>
  }
    

  // Custom InputTypes
  /**
   * WsCohort findUnique
   */
  export type WsCohortFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the WsCohort
     */
    select?: WsCohortSelect<ExtArgs> | null
    /**
     * Omit specific fields from the WsCohort
     */
    omit?: WsCohortOmit<ExtArgs> | null
    /**
     * Filter, which WsCohort to fetch.
     */
    where: WsCohortWhereUniqueInput
  }

  /**
   * WsCohort findUniqueOrThrow
   */
  export type WsCohortFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the WsCohort
     */
    select?: WsCohortSelect<ExtArgs> | null
    /**
     * Omit specific fields from the WsCohort
     */
    omit?: WsCohortOmit<ExtArgs> | null
    /**
     * Filter, which WsCohort to fetch.
     */
    where: WsCohortWhereUniqueInput
  }

  /**
   * WsCohort findFirst
   */
  export type WsCohortFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the WsCohort
     */
    select?: WsCohortSelect<ExtArgs> | null
    /**
     * Omit specific fields from the WsCohort
     */
    omit?: WsCohortOmit<ExtArgs> | null
    /**
     * Filter, which WsCohort to fetch.
     */
    where?: WsCohortWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of WsCohorts to fetch.
     */
    orderBy?: WsCohortOrderByWithRelationInput | WsCohortOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for WsCohorts.
     */
    cursor?: WsCohortWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` WsCohorts from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` WsCohorts.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of WsCohorts.
     */
    distinct?: WsCohortScalarFieldEnum | WsCohortScalarFieldEnum[]
  }

  /**
   * WsCohort findFirstOrThrow
   */
  export type WsCohortFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the WsCohort
     */
    select?: WsCohortSelect<ExtArgs> | null
    /**
     * Omit specific fields from the WsCohort
     */
    omit?: WsCohortOmit<ExtArgs> | null
    /**
     * Filter, which WsCohort to fetch.
     */
    where?: WsCohortWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of WsCohorts to fetch.
     */
    orderBy?: WsCohortOrderByWithRelationInput | WsCohortOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for WsCohorts.
     */
    cursor?: WsCohortWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` WsCohorts from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` WsCohorts.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of WsCohorts.
     */
    distinct?: WsCohortScalarFieldEnum | WsCohortScalarFieldEnum[]
  }

  /**
   * WsCohort findMany
   */
  export type WsCohortFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the WsCohort
     */
    select?: WsCohortSelect<ExtArgs> | null
    /**
     * Omit specific fields from the WsCohort
     */
    omit?: WsCohortOmit<ExtArgs> | null
    /**
     * Filter, which WsCohorts to fetch.
     */
    where?: WsCohortWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of WsCohorts to fetch.
     */
    orderBy?: WsCohortOrderByWithRelationInput | WsCohortOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing WsCohorts.
     */
    cursor?: WsCohortWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` WsCohorts from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` WsCohorts.
     */
    skip?: number
    distinct?: WsCohortScalarFieldEnum | WsCohortScalarFieldEnum[]
  }

  /**
   * WsCohort create
   */
  export type WsCohortCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the WsCohort
     */
    select?: WsCohortSelect<ExtArgs> | null
    /**
     * Omit specific fields from the WsCohort
     */
    omit?: WsCohortOmit<ExtArgs> | null
    /**
     * The data needed to create a WsCohort.
     */
    data: XOR<WsCohortCreateInput, WsCohortUncheckedCreateInput>
  }

  /**
   * WsCohort createMany
   */
  export type WsCohortCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many WsCohorts.
     */
    data: WsCohortCreateManyInput | WsCohortCreateManyInput[]
  }

  /**
   * WsCohort createManyAndReturn
   */
  export type WsCohortCreateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the WsCohort
     */
    select?: WsCohortSelectCreateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the WsCohort
     */
    omit?: WsCohortOmit<ExtArgs> | null
    /**
     * The data used to create many WsCohorts.
     */
    data: WsCohortCreateManyInput | WsCohortCreateManyInput[]
  }

  /**
   * WsCohort update
   */
  export type WsCohortUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the WsCohort
     */
    select?: WsCohortSelect<ExtArgs> | null
    /**
     * Omit specific fields from the WsCohort
     */
    omit?: WsCohortOmit<ExtArgs> | null
    /**
     * The data needed to update a WsCohort.
     */
    data: XOR<WsCohortUpdateInput, WsCohortUncheckedUpdateInput>
    /**
     * Choose, which WsCohort to update.
     */
    where: WsCohortWhereUniqueInput
  }

  /**
   * WsCohort updateMany
   */
  export type WsCohortUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update WsCohorts.
     */
    data: XOR<WsCohortUpdateManyMutationInput, WsCohortUncheckedUpdateManyInput>
    /**
     * Filter which WsCohorts to update
     */
    where?: WsCohortWhereInput
    /**
     * Limit how many WsCohorts to update.
     */
    limit?: number
  }

  /**
   * WsCohort updateManyAndReturn
   */
  export type WsCohortUpdateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the WsCohort
     */
    select?: WsCohortSelectUpdateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the WsCohort
     */
    omit?: WsCohortOmit<ExtArgs> | null
    /**
     * The data used to update WsCohorts.
     */
    data: XOR<WsCohortUpdateManyMutationInput, WsCohortUncheckedUpdateManyInput>
    /**
     * Filter which WsCohorts to update
     */
    where?: WsCohortWhereInput
    /**
     * Limit how many WsCohorts to update.
     */
    limit?: number
  }

  /**
   * WsCohort upsert
   */
  export type WsCohortUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the WsCohort
     */
    select?: WsCohortSelect<ExtArgs> | null
    /**
     * Omit specific fields from the WsCohort
     */
    omit?: WsCohortOmit<ExtArgs> | null
    /**
     * The filter to search for the WsCohort to update in case it exists.
     */
    where: WsCohortWhereUniqueInput
    /**
     * In case the WsCohort found by the `where` argument doesn't exist, create a new WsCohort with this data.
     */
    create: XOR<WsCohortCreateInput, WsCohortUncheckedCreateInput>
    /**
     * In case the WsCohort was found with the provided `where` argument, update it with this data.
     */
    update: XOR<WsCohortUpdateInput, WsCohortUncheckedUpdateInput>
  }

  /**
   * WsCohort delete
   */
  export type WsCohortDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the WsCohort
     */
    select?: WsCohortSelect<ExtArgs> | null
    /**
     * Omit specific fields from the WsCohort
     */
    omit?: WsCohortOmit<ExtArgs> | null
    /**
     * Filter which WsCohort to delete.
     */
    where: WsCohortWhereUniqueInput
  }

  /**
   * WsCohort deleteMany
   */
  export type WsCohortDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which WsCohorts to delete
     */
    where?: WsCohortWhereInput
    /**
     * Limit how many WsCohorts to delete.
     */
    limit?: number
  }

  /**
   * WsCohort without action
   */
  export type WsCohortDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the WsCohort
     */
    select?: WsCohortSelect<ExtArgs> | null
    /**
     * Omit specific fields from the WsCohort
     */
    omit?: WsCohortOmit<ExtArgs> | null
  }


  /**
   * Model WsDaily
   */

  export type AggregateWsDaily = {
    _count: WsDailyCountAggregateOutputType | null
    _avg: WsDailyAvgAggregateOutputType | null
    _sum: WsDailySumAggregateOutputType | null
    _min: WsDailyMinAggregateOutputType | null
    _max: WsDailyMaxAggregateOutputType | null
  }

  export type WsDailyAvgAggregateOutputType = {
    score: number | null
    trophies: number | null
    hunts: number | null
  }

  export type WsDailySumAggregateOutputType = {
    score: number | null
    trophies: number | null
    hunts: number | null
  }

  export type WsDailyMinAggregateOutputType = {
    day: string | null
    userId: string | null
    nick: string | null
    score: number | null
    trophies: number | null
    hunts: number | null
    seed: string | null
    heroId: string | null
    updatedAt: Date | null
  }

  export type WsDailyMaxAggregateOutputType = {
    day: string | null
    userId: string | null
    nick: string | null
    score: number | null
    trophies: number | null
    hunts: number | null
    seed: string | null
    heroId: string | null
    updatedAt: Date | null
  }

  export type WsDailyCountAggregateOutputType = {
    day: number
    userId: number
    nick: number
    score: number
    trophies: number
    hunts: number
    seed: number
    heroId: number
    updatedAt: number
    _all: number
  }


  export type WsDailyAvgAggregateInputType = {
    score?: true
    trophies?: true
    hunts?: true
  }

  export type WsDailySumAggregateInputType = {
    score?: true
    trophies?: true
    hunts?: true
  }

  export type WsDailyMinAggregateInputType = {
    day?: true
    userId?: true
    nick?: true
    score?: true
    trophies?: true
    hunts?: true
    seed?: true
    heroId?: true
    updatedAt?: true
  }

  export type WsDailyMaxAggregateInputType = {
    day?: true
    userId?: true
    nick?: true
    score?: true
    trophies?: true
    hunts?: true
    seed?: true
    heroId?: true
    updatedAt?: true
  }

  export type WsDailyCountAggregateInputType = {
    day?: true
    userId?: true
    nick?: true
    score?: true
    trophies?: true
    hunts?: true
    seed?: true
    heroId?: true
    updatedAt?: true
    _all?: true
  }

  export type WsDailyAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which WsDaily to aggregate.
     */
    where?: WsDailyWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of WsDailies to fetch.
     */
    orderBy?: WsDailyOrderByWithRelationInput | WsDailyOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: WsDailyWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` WsDailies from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` WsDailies.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned WsDailies
    **/
    _count?: true | WsDailyCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to average
    **/
    _avg?: WsDailyAvgAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to sum
    **/
    _sum?: WsDailySumAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: WsDailyMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: WsDailyMaxAggregateInputType
  }

  export type GetWsDailyAggregateType<T extends WsDailyAggregateArgs> = {
        [P in keyof T & keyof AggregateWsDaily]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateWsDaily[P]>
      : GetScalarType<T[P], AggregateWsDaily[P]>
  }




  export type WsDailyGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: WsDailyWhereInput
    orderBy?: WsDailyOrderByWithAggregationInput | WsDailyOrderByWithAggregationInput[]
    by: WsDailyScalarFieldEnum[] | WsDailyScalarFieldEnum
    having?: WsDailyScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: WsDailyCountAggregateInputType | true
    _avg?: WsDailyAvgAggregateInputType
    _sum?: WsDailySumAggregateInputType
    _min?: WsDailyMinAggregateInputType
    _max?: WsDailyMaxAggregateInputType
  }

  export type WsDailyGroupByOutputType = {
    day: string
    userId: string
    nick: string
    score: number
    trophies: number
    hunts: number
    seed: string
    heroId: string
    updatedAt: Date
    _count: WsDailyCountAggregateOutputType | null
    _avg: WsDailyAvgAggregateOutputType | null
    _sum: WsDailySumAggregateOutputType | null
    _min: WsDailyMinAggregateOutputType | null
    _max: WsDailyMaxAggregateOutputType | null
  }

  type GetWsDailyGroupByPayload<T extends WsDailyGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<WsDailyGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof WsDailyGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], WsDailyGroupByOutputType[P]>
            : GetScalarType<T[P], WsDailyGroupByOutputType[P]>
        }
      >
    >


  export type WsDailySelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    day?: boolean
    userId?: boolean
    nick?: boolean
    score?: boolean
    trophies?: boolean
    hunts?: boolean
    seed?: boolean
    heroId?: boolean
    updatedAt?: boolean
  }, ExtArgs["result"]["wsDaily"]>

  export type WsDailySelectCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    day?: boolean
    userId?: boolean
    nick?: boolean
    score?: boolean
    trophies?: boolean
    hunts?: boolean
    seed?: boolean
    heroId?: boolean
    updatedAt?: boolean
  }, ExtArgs["result"]["wsDaily"]>

  export type WsDailySelectUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    day?: boolean
    userId?: boolean
    nick?: boolean
    score?: boolean
    trophies?: boolean
    hunts?: boolean
    seed?: boolean
    heroId?: boolean
    updatedAt?: boolean
  }, ExtArgs["result"]["wsDaily"]>

  export type WsDailySelectScalar = {
    day?: boolean
    userId?: boolean
    nick?: boolean
    score?: boolean
    trophies?: boolean
    hunts?: boolean
    seed?: boolean
    heroId?: boolean
    updatedAt?: boolean
  }

  export type WsDailyOmit<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetOmit<"day" | "userId" | "nick" | "score" | "trophies" | "hunts" | "seed" | "heroId" | "updatedAt", ExtArgs["result"]["wsDaily"]>

  export type $WsDailyPayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "WsDaily"
    objects: {}
    scalars: $Extensions.GetPayloadResult<{
      day: string
      userId: string
      nick: string
      score: number
      trophies: number
      hunts: number
      seed: string
      heroId: string
      updatedAt: Date
    }, ExtArgs["result"]["wsDaily"]>
    composites: {}
  }

  type WsDailyGetPayload<S extends boolean | null | undefined | WsDailyDefaultArgs> = $Result.GetResult<Prisma.$WsDailyPayload, S>

  type WsDailyCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> =
    Omit<WsDailyFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
      select?: WsDailyCountAggregateInputType | true
    }

  export interface WsDailyDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['WsDaily'], meta: { name: 'WsDaily' } }
    /**
     * Find zero or one WsDaily that matches the filter.
     * @param {WsDailyFindUniqueArgs} args - Arguments to find a WsDaily
     * @example
     * // Get one WsDaily
     * const wsDaily = await prisma.wsDaily.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends WsDailyFindUniqueArgs>(args: SelectSubset<T, WsDailyFindUniqueArgs<ExtArgs>>): Prisma__WsDailyClient<$Result.GetResult<Prisma.$WsDailyPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find one WsDaily that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {WsDailyFindUniqueOrThrowArgs} args - Arguments to find a WsDaily
     * @example
     * // Get one WsDaily
     * const wsDaily = await prisma.wsDaily.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends WsDailyFindUniqueOrThrowArgs>(args: SelectSubset<T, WsDailyFindUniqueOrThrowArgs<ExtArgs>>): Prisma__WsDailyClient<$Result.GetResult<Prisma.$WsDailyPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first WsDaily that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {WsDailyFindFirstArgs} args - Arguments to find a WsDaily
     * @example
     * // Get one WsDaily
     * const wsDaily = await prisma.wsDaily.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends WsDailyFindFirstArgs>(args?: SelectSubset<T, WsDailyFindFirstArgs<ExtArgs>>): Prisma__WsDailyClient<$Result.GetResult<Prisma.$WsDailyPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first WsDaily that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {WsDailyFindFirstOrThrowArgs} args - Arguments to find a WsDaily
     * @example
     * // Get one WsDaily
     * const wsDaily = await prisma.wsDaily.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends WsDailyFindFirstOrThrowArgs>(args?: SelectSubset<T, WsDailyFindFirstOrThrowArgs<ExtArgs>>): Prisma__WsDailyClient<$Result.GetResult<Prisma.$WsDailyPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find zero or more WsDailies that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {WsDailyFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all WsDailies
     * const wsDailies = await prisma.wsDaily.findMany()
     * 
     * // Get first 10 WsDailies
     * const wsDailies = await prisma.wsDaily.findMany({ take: 10 })
     * 
     * // Only select the `day`
     * const wsDailyWithDayOnly = await prisma.wsDaily.findMany({ select: { day: true } })
     * 
     */
    findMany<T extends WsDailyFindManyArgs>(args?: SelectSubset<T, WsDailyFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$WsDailyPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>

    /**
     * Create a WsDaily.
     * @param {WsDailyCreateArgs} args - Arguments to create a WsDaily.
     * @example
     * // Create one WsDaily
     * const WsDaily = await prisma.wsDaily.create({
     *   data: {
     *     // ... data to create a WsDaily
     *   }
     * })
     * 
     */
    create<T extends WsDailyCreateArgs>(args: SelectSubset<T, WsDailyCreateArgs<ExtArgs>>): Prisma__WsDailyClient<$Result.GetResult<Prisma.$WsDailyPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Create many WsDailies.
     * @param {WsDailyCreateManyArgs} args - Arguments to create many WsDailies.
     * @example
     * // Create many WsDailies
     * const wsDaily = await prisma.wsDaily.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends WsDailyCreateManyArgs>(args?: SelectSubset<T, WsDailyCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create many WsDailies and returns the data saved in the database.
     * @param {WsDailyCreateManyAndReturnArgs} args - Arguments to create many WsDailies.
     * @example
     * // Create many WsDailies
     * const wsDaily = await prisma.wsDaily.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Create many WsDailies and only return the `day`
     * const wsDailyWithDayOnly = await prisma.wsDaily.createManyAndReturn({
     *   select: { day: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    createManyAndReturn<T extends WsDailyCreateManyAndReturnArgs>(args?: SelectSubset<T, WsDailyCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$WsDailyPayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>

    /**
     * Delete a WsDaily.
     * @param {WsDailyDeleteArgs} args - Arguments to delete one WsDaily.
     * @example
     * // Delete one WsDaily
     * const WsDaily = await prisma.wsDaily.delete({
     *   where: {
     *     // ... filter to delete one WsDaily
     *   }
     * })
     * 
     */
    delete<T extends WsDailyDeleteArgs>(args: SelectSubset<T, WsDailyDeleteArgs<ExtArgs>>): Prisma__WsDailyClient<$Result.GetResult<Prisma.$WsDailyPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Update one WsDaily.
     * @param {WsDailyUpdateArgs} args - Arguments to update one WsDaily.
     * @example
     * // Update one WsDaily
     * const wsDaily = await prisma.wsDaily.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends WsDailyUpdateArgs>(args: SelectSubset<T, WsDailyUpdateArgs<ExtArgs>>): Prisma__WsDailyClient<$Result.GetResult<Prisma.$WsDailyPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Delete zero or more WsDailies.
     * @param {WsDailyDeleteManyArgs} args - Arguments to filter WsDailies to delete.
     * @example
     * // Delete a few WsDailies
     * const { count } = await prisma.wsDaily.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends WsDailyDeleteManyArgs>(args?: SelectSubset<T, WsDailyDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more WsDailies.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {WsDailyUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many WsDailies
     * const wsDaily = await prisma.wsDaily.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends WsDailyUpdateManyArgs>(args: SelectSubset<T, WsDailyUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more WsDailies and returns the data updated in the database.
     * @param {WsDailyUpdateManyAndReturnArgs} args - Arguments to update many WsDailies.
     * @example
     * // Update many WsDailies
     * const wsDaily = await prisma.wsDaily.updateManyAndReturn({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Update zero or more WsDailies and only return the `day`
     * const wsDailyWithDayOnly = await prisma.wsDaily.updateManyAndReturn({
     *   select: { day: true },
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    updateManyAndReturn<T extends WsDailyUpdateManyAndReturnArgs>(args: SelectSubset<T, WsDailyUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$WsDailyPayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>

    /**
     * Create or update one WsDaily.
     * @param {WsDailyUpsertArgs} args - Arguments to update or create a WsDaily.
     * @example
     * // Update or create a WsDaily
     * const wsDaily = await prisma.wsDaily.upsert({
     *   create: {
     *     // ... data to create a WsDaily
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the WsDaily we want to update
     *   }
     * })
     */
    upsert<T extends WsDailyUpsertArgs>(args: SelectSubset<T, WsDailyUpsertArgs<ExtArgs>>): Prisma__WsDailyClient<$Result.GetResult<Prisma.$WsDailyPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>


    /**
     * Count the number of WsDailies.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {WsDailyCountArgs} args - Arguments to filter WsDailies to count.
     * @example
     * // Count the number of WsDailies
     * const count = await prisma.wsDaily.count({
     *   where: {
     *     // ... the filter for the WsDailies we want to count
     *   }
     * })
    **/
    count<T extends WsDailyCountArgs>(
      args?: Subset<T, WsDailyCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], WsDailyCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a WsDaily.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {WsDailyAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
     * @example
     * // Ordered by age ascending
     * // Where email contains prisma.io
     * // Limited to the 10 users
     * const aggregations = await prisma.user.aggregate({
     *   _avg: {
     *     age: true,
     *   },
     *   where: {
     *     email: {
     *       contains: "prisma.io",
     *     },
     *   },
     *   orderBy: {
     *     age: "asc",
     *   },
     *   take: 10,
     * })
    **/
    aggregate<T extends WsDailyAggregateArgs>(args: Subset<T, WsDailyAggregateArgs>): Prisma.PrismaPromise<GetWsDailyAggregateType<T>>

    /**
     * Group by WsDaily.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {WsDailyGroupByArgs} args - Group by arguments.
     * @example
     * // Group by city, order by createdAt, get count
     * const result = await prisma.user.groupBy({
     *   by: ['city', 'createdAt'],
     *   orderBy: {
     *     createdAt: true
     *   },
     *   _count: {
     *     _all: true
     *   },
     * })
     * 
    **/
    groupBy<
      T extends WsDailyGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: WsDailyGroupByArgs['orderBy'] }
        : { orderBy?: WsDailyGroupByArgs['orderBy'] },
      OrderFields extends ExcludeUnderscoreKeys<Keys<MaybeTupleToUnion<T['orderBy']>>>,
      ByFields extends MaybeTupleToUnion<T['by']>,
      ByValid extends Has<ByFields, OrderFields>,
      HavingFields extends GetHavingFields<T['having']>,
      HavingValid extends Has<ByFields, HavingFields>,
      ByEmpty extends T['by'] extends never[] ? True : False,
      InputErrors extends ByEmpty extends True
      ? `Error: "by" must not be empty.`
      : HavingValid extends False
      ? {
          [P in HavingFields]: P extends ByFields
            ? never
            : P extends string
            ? `Error: Field "${P}" used in "having" needs to be provided in "by".`
            : [
                Error,
                'Field ',
                P,
                ` in "having" needs to be provided in "by"`,
              ]
        }[HavingFields]
      : 'take' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "take", you also need to provide "orderBy"'
      : 'skip' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "skip", you also need to provide "orderBy"'
      : ByValid extends True
      ? {}
      : {
          [P in OrderFields]: P extends ByFields
            ? never
            : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
        }[OrderFields]
    >(args: SubsetIntersection<T, WsDailyGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetWsDailyGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the WsDaily model
   */
  readonly fields: WsDailyFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for WsDaily.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__WsDailyClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    /**
     * Attaches callbacks for the resolution and/or rejection of the Promise.
     * @param onfulfilled The callback to execute when the Promise is resolved.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of which ever callback is executed.
     */
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): $Utils.JsPromise<TResult1 | TResult2>
    /**
     * Attaches a callback for only the rejection of the Promise.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of the callback.
     */
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): $Utils.JsPromise<T | TResult>
    /**
     * Attaches a callback that is invoked when the Promise is settled (fulfilled or rejected). The
     * resolved value cannot be modified from the callback.
     * @param onfinally The callback to execute when the Promise is settled (fulfilled or rejected).
     * @returns A Promise for the completion of the callback.
     */
    finally(onfinally?: (() => void) | undefined | null): $Utils.JsPromise<T>
  }




  /**
   * Fields of the WsDaily model
   */
  interface WsDailyFieldRefs {
    readonly day: FieldRef<"WsDaily", 'String'>
    readonly userId: FieldRef<"WsDaily", 'String'>
    readonly nick: FieldRef<"WsDaily", 'String'>
    readonly score: FieldRef<"WsDaily", 'Int'>
    readonly trophies: FieldRef<"WsDaily", 'Int'>
    readonly hunts: FieldRef<"WsDaily", 'Int'>
    readonly seed: FieldRef<"WsDaily", 'String'>
    readonly heroId: FieldRef<"WsDaily", 'String'>
    readonly updatedAt: FieldRef<"WsDaily", 'DateTime'>
  }
    

  // Custom InputTypes
  /**
   * WsDaily findUnique
   */
  export type WsDailyFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the WsDaily
     */
    select?: WsDailySelect<ExtArgs> | null
    /**
     * Omit specific fields from the WsDaily
     */
    omit?: WsDailyOmit<ExtArgs> | null
    /**
     * Filter, which WsDaily to fetch.
     */
    where: WsDailyWhereUniqueInput
  }

  /**
   * WsDaily findUniqueOrThrow
   */
  export type WsDailyFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the WsDaily
     */
    select?: WsDailySelect<ExtArgs> | null
    /**
     * Omit specific fields from the WsDaily
     */
    omit?: WsDailyOmit<ExtArgs> | null
    /**
     * Filter, which WsDaily to fetch.
     */
    where: WsDailyWhereUniqueInput
  }

  /**
   * WsDaily findFirst
   */
  export type WsDailyFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the WsDaily
     */
    select?: WsDailySelect<ExtArgs> | null
    /**
     * Omit specific fields from the WsDaily
     */
    omit?: WsDailyOmit<ExtArgs> | null
    /**
     * Filter, which WsDaily to fetch.
     */
    where?: WsDailyWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of WsDailies to fetch.
     */
    orderBy?: WsDailyOrderByWithRelationInput | WsDailyOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for WsDailies.
     */
    cursor?: WsDailyWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` WsDailies from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` WsDailies.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of WsDailies.
     */
    distinct?: WsDailyScalarFieldEnum | WsDailyScalarFieldEnum[]
  }

  /**
   * WsDaily findFirstOrThrow
   */
  export type WsDailyFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the WsDaily
     */
    select?: WsDailySelect<ExtArgs> | null
    /**
     * Omit specific fields from the WsDaily
     */
    omit?: WsDailyOmit<ExtArgs> | null
    /**
     * Filter, which WsDaily to fetch.
     */
    where?: WsDailyWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of WsDailies to fetch.
     */
    orderBy?: WsDailyOrderByWithRelationInput | WsDailyOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for WsDailies.
     */
    cursor?: WsDailyWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` WsDailies from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` WsDailies.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of WsDailies.
     */
    distinct?: WsDailyScalarFieldEnum | WsDailyScalarFieldEnum[]
  }

  /**
   * WsDaily findMany
   */
  export type WsDailyFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the WsDaily
     */
    select?: WsDailySelect<ExtArgs> | null
    /**
     * Omit specific fields from the WsDaily
     */
    omit?: WsDailyOmit<ExtArgs> | null
    /**
     * Filter, which WsDailies to fetch.
     */
    where?: WsDailyWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of WsDailies to fetch.
     */
    orderBy?: WsDailyOrderByWithRelationInput | WsDailyOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing WsDailies.
     */
    cursor?: WsDailyWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` WsDailies from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` WsDailies.
     */
    skip?: number
    distinct?: WsDailyScalarFieldEnum | WsDailyScalarFieldEnum[]
  }

  /**
   * WsDaily create
   */
  export type WsDailyCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the WsDaily
     */
    select?: WsDailySelect<ExtArgs> | null
    /**
     * Omit specific fields from the WsDaily
     */
    omit?: WsDailyOmit<ExtArgs> | null
    /**
     * The data needed to create a WsDaily.
     */
    data: XOR<WsDailyCreateInput, WsDailyUncheckedCreateInput>
  }

  /**
   * WsDaily createMany
   */
  export type WsDailyCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many WsDailies.
     */
    data: WsDailyCreateManyInput | WsDailyCreateManyInput[]
  }

  /**
   * WsDaily createManyAndReturn
   */
  export type WsDailyCreateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the WsDaily
     */
    select?: WsDailySelectCreateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the WsDaily
     */
    omit?: WsDailyOmit<ExtArgs> | null
    /**
     * The data used to create many WsDailies.
     */
    data: WsDailyCreateManyInput | WsDailyCreateManyInput[]
  }

  /**
   * WsDaily update
   */
  export type WsDailyUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the WsDaily
     */
    select?: WsDailySelect<ExtArgs> | null
    /**
     * Omit specific fields from the WsDaily
     */
    omit?: WsDailyOmit<ExtArgs> | null
    /**
     * The data needed to update a WsDaily.
     */
    data: XOR<WsDailyUpdateInput, WsDailyUncheckedUpdateInput>
    /**
     * Choose, which WsDaily to update.
     */
    where: WsDailyWhereUniqueInput
  }

  /**
   * WsDaily updateMany
   */
  export type WsDailyUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update WsDailies.
     */
    data: XOR<WsDailyUpdateManyMutationInput, WsDailyUncheckedUpdateManyInput>
    /**
     * Filter which WsDailies to update
     */
    where?: WsDailyWhereInput
    /**
     * Limit how many WsDailies to update.
     */
    limit?: number
  }

  /**
   * WsDaily updateManyAndReturn
   */
  export type WsDailyUpdateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the WsDaily
     */
    select?: WsDailySelectUpdateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the WsDaily
     */
    omit?: WsDailyOmit<ExtArgs> | null
    /**
     * The data used to update WsDailies.
     */
    data: XOR<WsDailyUpdateManyMutationInput, WsDailyUncheckedUpdateManyInput>
    /**
     * Filter which WsDailies to update
     */
    where?: WsDailyWhereInput
    /**
     * Limit how many WsDailies to update.
     */
    limit?: number
  }

  /**
   * WsDaily upsert
   */
  export type WsDailyUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the WsDaily
     */
    select?: WsDailySelect<ExtArgs> | null
    /**
     * Omit specific fields from the WsDaily
     */
    omit?: WsDailyOmit<ExtArgs> | null
    /**
     * The filter to search for the WsDaily to update in case it exists.
     */
    where: WsDailyWhereUniqueInput
    /**
     * In case the WsDaily found by the `where` argument doesn't exist, create a new WsDaily with this data.
     */
    create: XOR<WsDailyCreateInput, WsDailyUncheckedCreateInput>
    /**
     * In case the WsDaily was found with the provided `where` argument, update it with this data.
     */
    update: XOR<WsDailyUpdateInput, WsDailyUncheckedUpdateInput>
  }

  /**
   * WsDaily delete
   */
  export type WsDailyDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the WsDaily
     */
    select?: WsDailySelect<ExtArgs> | null
    /**
     * Omit specific fields from the WsDaily
     */
    omit?: WsDailyOmit<ExtArgs> | null
    /**
     * Filter which WsDaily to delete.
     */
    where: WsDailyWhereUniqueInput
  }

  /**
   * WsDaily deleteMany
   */
  export type WsDailyDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which WsDailies to delete
     */
    where?: WsDailyWhereInput
    /**
     * Limit how many WsDailies to delete.
     */
    limit?: number
  }

  /**
   * WsDaily without action
   */
  export type WsDailyDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the WsDaily
     */
    select?: WsDailySelect<ExtArgs> | null
    /**
     * Omit specific fields from the WsDaily
     */
    omit?: WsDailyOmit<ExtArgs> | null
  }


  /**
   * Model WsFriendDuel
   */

  export type AggregateWsFriendDuel = {
    _count: WsFriendDuelCountAggregateOutputType | null
    _min: WsFriendDuelMinAggregateOutputType | null
    _max: WsFriendDuelMaxAggregateOutputType | null
  }

  export type WsFriendDuelMinAggregateOutputType = {
    code: string | null
    hostGhost: string | null
    hostNick: string | null
    guestGhost: string | null
    guestNick: string | null
    status: string | null
    combatSeed: string | null
    createdAt: Date | null
    updatedAt: Date | null
  }

  export type WsFriendDuelMaxAggregateOutputType = {
    code: string | null
    hostGhost: string | null
    hostNick: string | null
    guestGhost: string | null
    guestNick: string | null
    status: string | null
    combatSeed: string | null
    createdAt: Date | null
    updatedAt: Date | null
  }

  export type WsFriendDuelCountAggregateOutputType = {
    code: number
    hostGhost: number
    hostNick: number
    guestGhost: number
    guestNick: number
    status: number
    combatSeed: number
    createdAt: number
    updatedAt: number
    _all: number
  }


  export type WsFriendDuelMinAggregateInputType = {
    code?: true
    hostGhost?: true
    hostNick?: true
    guestGhost?: true
    guestNick?: true
    status?: true
    combatSeed?: true
    createdAt?: true
    updatedAt?: true
  }

  export type WsFriendDuelMaxAggregateInputType = {
    code?: true
    hostGhost?: true
    hostNick?: true
    guestGhost?: true
    guestNick?: true
    status?: true
    combatSeed?: true
    createdAt?: true
    updatedAt?: true
  }

  export type WsFriendDuelCountAggregateInputType = {
    code?: true
    hostGhost?: true
    hostNick?: true
    guestGhost?: true
    guestNick?: true
    status?: true
    combatSeed?: true
    createdAt?: true
    updatedAt?: true
    _all?: true
  }

  export type WsFriendDuelAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which WsFriendDuel to aggregate.
     */
    where?: WsFriendDuelWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of WsFriendDuels to fetch.
     */
    orderBy?: WsFriendDuelOrderByWithRelationInput | WsFriendDuelOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: WsFriendDuelWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` WsFriendDuels from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` WsFriendDuels.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned WsFriendDuels
    **/
    _count?: true | WsFriendDuelCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: WsFriendDuelMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: WsFriendDuelMaxAggregateInputType
  }

  export type GetWsFriendDuelAggregateType<T extends WsFriendDuelAggregateArgs> = {
        [P in keyof T & keyof AggregateWsFriendDuel]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateWsFriendDuel[P]>
      : GetScalarType<T[P], AggregateWsFriendDuel[P]>
  }




  export type WsFriendDuelGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: WsFriendDuelWhereInput
    orderBy?: WsFriendDuelOrderByWithAggregationInput | WsFriendDuelOrderByWithAggregationInput[]
    by: WsFriendDuelScalarFieldEnum[] | WsFriendDuelScalarFieldEnum
    having?: WsFriendDuelScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: WsFriendDuelCountAggregateInputType | true
    _min?: WsFriendDuelMinAggregateInputType
    _max?: WsFriendDuelMaxAggregateInputType
  }

  export type WsFriendDuelGroupByOutputType = {
    code: string
    hostGhost: string | null
    hostNick: string | null
    guestGhost: string | null
    guestNick: string | null
    status: string
    combatSeed: string | null
    createdAt: Date
    updatedAt: Date
    _count: WsFriendDuelCountAggregateOutputType | null
    _min: WsFriendDuelMinAggregateOutputType | null
    _max: WsFriendDuelMaxAggregateOutputType | null
  }

  type GetWsFriendDuelGroupByPayload<T extends WsFriendDuelGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<WsFriendDuelGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof WsFriendDuelGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], WsFriendDuelGroupByOutputType[P]>
            : GetScalarType<T[P], WsFriendDuelGroupByOutputType[P]>
        }
      >
    >


  export type WsFriendDuelSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    code?: boolean
    hostGhost?: boolean
    hostNick?: boolean
    guestGhost?: boolean
    guestNick?: boolean
    status?: boolean
    combatSeed?: boolean
    createdAt?: boolean
    updatedAt?: boolean
  }, ExtArgs["result"]["wsFriendDuel"]>

  export type WsFriendDuelSelectCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    code?: boolean
    hostGhost?: boolean
    hostNick?: boolean
    guestGhost?: boolean
    guestNick?: boolean
    status?: boolean
    combatSeed?: boolean
    createdAt?: boolean
    updatedAt?: boolean
  }, ExtArgs["result"]["wsFriendDuel"]>

  export type WsFriendDuelSelectUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    code?: boolean
    hostGhost?: boolean
    hostNick?: boolean
    guestGhost?: boolean
    guestNick?: boolean
    status?: boolean
    combatSeed?: boolean
    createdAt?: boolean
    updatedAt?: boolean
  }, ExtArgs["result"]["wsFriendDuel"]>

  export type WsFriendDuelSelectScalar = {
    code?: boolean
    hostGhost?: boolean
    hostNick?: boolean
    guestGhost?: boolean
    guestNick?: boolean
    status?: boolean
    combatSeed?: boolean
    createdAt?: boolean
    updatedAt?: boolean
  }

  export type WsFriendDuelOmit<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetOmit<"code" | "hostGhost" | "hostNick" | "guestGhost" | "guestNick" | "status" | "combatSeed" | "createdAt" | "updatedAt", ExtArgs["result"]["wsFriendDuel"]>

  export type $WsFriendDuelPayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "WsFriendDuel"
    objects: {}
    scalars: $Extensions.GetPayloadResult<{
      code: string
      hostGhost: string | null
      hostNick: string | null
      guestGhost: string | null
      guestNick: string | null
      status: string
      combatSeed: string | null
      createdAt: Date
      updatedAt: Date
    }, ExtArgs["result"]["wsFriendDuel"]>
    composites: {}
  }

  type WsFriendDuelGetPayload<S extends boolean | null | undefined | WsFriendDuelDefaultArgs> = $Result.GetResult<Prisma.$WsFriendDuelPayload, S>

  type WsFriendDuelCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> =
    Omit<WsFriendDuelFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
      select?: WsFriendDuelCountAggregateInputType | true
    }

  export interface WsFriendDuelDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['WsFriendDuel'], meta: { name: 'WsFriendDuel' } }
    /**
     * Find zero or one WsFriendDuel that matches the filter.
     * @param {WsFriendDuelFindUniqueArgs} args - Arguments to find a WsFriendDuel
     * @example
     * // Get one WsFriendDuel
     * const wsFriendDuel = await prisma.wsFriendDuel.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends WsFriendDuelFindUniqueArgs>(args: SelectSubset<T, WsFriendDuelFindUniqueArgs<ExtArgs>>): Prisma__WsFriendDuelClient<$Result.GetResult<Prisma.$WsFriendDuelPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find one WsFriendDuel that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {WsFriendDuelFindUniqueOrThrowArgs} args - Arguments to find a WsFriendDuel
     * @example
     * // Get one WsFriendDuel
     * const wsFriendDuel = await prisma.wsFriendDuel.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends WsFriendDuelFindUniqueOrThrowArgs>(args: SelectSubset<T, WsFriendDuelFindUniqueOrThrowArgs<ExtArgs>>): Prisma__WsFriendDuelClient<$Result.GetResult<Prisma.$WsFriendDuelPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first WsFriendDuel that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {WsFriendDuelFindFirstArgs} args - Arguments to find a WsFriendDuel
     * @example
     * // Get one WsFriendDuel
     * const wsFriendDuel = await prisma.wsFriendDuel.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends WsFriendDuelFindFirstArgs>(args?: SelectSubset<T, WsFriendDuelFindFirstArgs<ExtArgs>>): Prisma__WsFriendDuelClient<$Result.GetResult<Prisma.$WsFriendDuelPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first WsFriendDuel that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {WsFriendDuelFindFirstOrThrowArgs} args - Arguments to find a WsFriendDuel
     * @example
     * // Get one WsFriendDuel
     * const wsFriendDuel = await prisma.wsFriendDuel.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends WsFriendDuelFindFirstOrThrowArgs>(args?: SelectSubset<T, WsFriendDuelFindFirstOrThrowArgs<ExtArgs>>): Prisma__WsFriendDuelClient<$Result.GetResult<Prisma.$WsFriendDuelPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find zero or more WsFriendDuels that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {WsFriendDuelFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all WsFriendDuels
     * const wsFriendDuels = await prisma.wsFriendDuel.findMany()
     * 
     * // Get first 10 WsFriendDuels
     * const wsFriendDuels = await prisma.wsFriendDuel.findMany({ take: 10 })
     * 
     * // Only select the `code`
     * const wsFriendDuelWithCodeOnly = await prisma.wsFriendDuel.findMany({ select: { code: true } })
     * 
     */
    findMany<T extends WsFriendDuelFindManyArgs>(args?: SelectSubset<T, WsFriendDuelFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$WsFriendDuelPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>

    /**
     * Create a WsFriendDuel.
     * @param {WsFriendDuelCreateArgs} args - Arguments to create a WsFriendDuel.
     * @example
     * // Create one WsFriendDuel
     * const WsFriendDuel = await prisma.wsFriendDuel.create({
     *   data: {
     *     // ... data to create a WsFriendDuel
     *   }
     * })
     * 
     */
    create<T extends WsFriendDuelCreateArgs>(args: SelectSubset<T, WsFriendDuelCreateArgs<ExtArgs>>): Prisma__WsFriendDuelClient<$Result.GetResult<Prisma.$WsFriendDuelPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Create many WsFriendDuels.
     * @param {WsFriendDuelCreateManyArgs} args - Arguments to create many WsFriendDuels.
     * @example
     * // Create many WsFriendDuels
     * const wsFriendDuel = await prisma.wsFriendDuel.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends WsFriendDuelCreateManyArgs>(args?: SelectSubset<T, WsFriendDuelCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create many WsFriendDuels and returns the data saved in the database.
     * @param {WsFriendDuelCreateManyAndReturnArgs} args - Arguments to create many WsFriendDuels.
     * @example
     * // Create many WsFriendDuels
     * const wsFriendDuel = await prisma.wsFriendDuel.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Create many WsFriendDuels and only return the `code`
     * const wsFriendDuelWithCodeOnly = await prisma.wsFriendDuel.createManyAndReturn({
     *   select: { code: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    createManyAndReturn<T extends WsFriendDuelCreateManyAndReturnArgs>(args?: SelectSubset<T, WsFriendDuelCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$WsFriendDuelPayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>

    /**
     * Delete a WsFriendDuel.
     * @param {WsFriendDuelDeleteArgs} args - Arguments to delete one WsFriendDuel.
     * @example
     * // Delete one WsFriendDuel
     * const WsFriendDuel = await prisma.wsFriendDuel.delete({
     *   where: {
     *     // ... filter to delete one WsFriendDuel
     *   }
     * })
     * 
     */
    delete<T extends WsFriendDuelDeleteArgs>(args: SelectSubset<T, WsFriendDuelDeleteArgs<ExtArgs>>): Prisma__WsFriendDuelClient<$Result.GetResult<Prisma.$WsFriendDuelPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Update one WsFriendDuel.
     * @param {WsFriendDuelUpdateArgs} args - Arguments to update one WsFriendDuel.
     * @example
     * // Update one WsFriendDuel
     * const wsFriendDuel = await prisma.wsFriendDuel.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends WsFriendDuelUpdateArgs>(args: SelectSubset<T, WsFriendDuelUpdateArgs<ExtArgs>>): Prisma__WsFriendDuelClient<$Result.GetResult<Prisma.$WsFriendDuelPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Delete zero or more WsFriendDuels.
     * @param {WsFriendDuelDeleteManyArgs} args - Arguments to filter WsFriendDuels to delete.
     * @example
     * // Delete a few WsFriendDuels
     * const { count } = await prisma.wsFriendDuel.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends WsFriendDuelDeleteManyArgs>(args?: SelectSubset<T, WsFriendDuelDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more WsFriendDuels.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {WsFriendDuelUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many WsFriendDuels
     * const wsFriendDuel = await prisma.wsFriendDuel.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends WsFriendDuelUpdateManyArgs>(args: SelectSubset<T, WsFriendDuelUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more WsFriendDuels and returns the data updated in the database.
     * @param {WsFriendDuelUpdateManyAndReturnArgs} args - Arguments to update many WsFriendDuels.
     * @example
     * // Update many WsFriendDuels
     * const wsFriendDuel = await prisma.wsFriendDuel.updateManyAndReturn({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Update zero or more WsFriendDuels and only return the `code`
     * const wsFriendDuelWithCodeOnly = await prisma.wsFriendDuel.updateManyAndReturn({
     *   select: { code: true },
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    updateManyAndReturn<T extends WsFriendDuelUpdateManyAndReturnArgs>(args: SelectSubset<T, WsFriendDuelUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$WsFriendDuelPayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>

    /**
     * Create or update one WsFriendDuel.
     * @param {WsFriendDuelUpsertArgs} args - Arguments to update or create a WsFriendDuel.
     * @example
     * // Update or create a WsFriendDuel
     * const wsFriendDuel = await prisma.wsFriendDuel.upsert({
     *   create: {
     *     // ... data to create a WsFriendDuel
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the WsFriendDuel we want to update
     *   }
     * })
     */
    upsert<T extends WsFriendDuelUpsertArgs>(args: SelectSubset<T, WsFriendDuelUpsertArgs<ExtArgs>>): Prisma__WsFriendDuelClient<$Result.GetResult<Prisma.$WsFriendDuelPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>


    /**
     * Count the number of WsFriendDuels.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {WsFriendDuelCountArgs} args - Arguments to filter WsFriendDuels to count.
     * @example
     * // Count the number of WsFriendDuels
     * const count = await prisma.wsFriendDuel.count({
     *   where: {
     *     // ... the filter for the WsFriendDuels we want to count
     *   }
     * })
    **/
    count<T extends WsFriendDuelCountArgs>(
      args?: Subset<T, WsFriendDuelCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], WsFriendDuelCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a WsFriendDuel.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {WsFriendDuelAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
     * @example
     * // Ordered by age ascending
     * // Where email contains prisma.io
     * // Limited to the 10 users
     * const aggregations = await prisma.user.aggregate({
     *   _avg: {
     *     age: true,
     *   },
     *   where: {
     *     email: {
     *       contains: "prisma.io",
     *     },
     *   },
     *   orderBy: {
     *     age: "asc",
     *   },
     *   take: 10,
     * })
    **/
    aggregate<T extends WsFriendDuelAggregateArgs>(args: Subset<T, WsFriendDuelAggregateArgs>): Prisma.PrismaPromise<GetWsFriendDuelAggregateType<T>>

    /**
     * Group by WsFriendDuel.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {WsFriendDuelGroupByArgs} args - Group by arguments.
     * @example
     * // Group by city, order by createdAt, get count
     * const result = await prisma.user.groupBy({
     *   by: ['city', 'createdAt'],
     *   orderBy: {
     *     createdAt: true
     *   },
     *   _count: {
     *     _all: true
     *   },
     * })
     * 
    **/
    groupBy<
      T extends WsFriendDuelGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: WsFriendDuelGroupByArgs['orderBy'] }
        : { orderBy?: WsFriendDuelGroupByArgs['orderBy'] },
      OrderFields extends ExcludeUnderscoreKeys<Keys<MaybeTupleToUnion<T['orderBy']>>>,
      ByFields extends MaybeTupleToUnion<T['by']>,
      ByValid extends Has<ByFields, OrderFields>,
      HavingFields extends GetHavingFields<T['having']>,
      HavingValid extends Has<ByFields, HavingFields>,
      ByEmpty extends T['by'] extends never[] ? True : False,
      InputErrors extends ByEmpty extends True
      ? `Error: "by" must not be empty.`
      : HavingValid extends False
      ? {
          [P in HavingFields]: P extends ByFields
            ? never
            : P extends string
            ? `Error: Field "${P}" used in "having" needs to be provided in "by".`
            : [
                Error,
                'Field ',
                P,
                ` in "having" needs to be provided in "by"`,
              ]
        }[HavingFields]
      : 'take' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "take", you also need to provide "orderBy"'
      : 'skip' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "skip", you also need to provide "orderBy"'
      : ByValid extends True
      ? {}
      : {
          [P in OrderFields]: P extends ByFields
            ? never
            : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
        }[OrderFields]
    >(args: SubsetIntersection<T, WsFriendDuelGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetWsFriendDuelGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the WsFriendDuel model
   */
  readonly fields: WsFriendDuelFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for WsFriendDuel.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__WsFriendDuelClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    /**
     * Attaches callbacks for the resolution and/or rejection of the Promise.
     * @param onfulfilled The callback to execute when the Promise is resolved.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of which ever callback is executed.
     */
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): $Utils.JsPromise<TResult1 | TResult2>
    /**
     * Attaches a callback for only the rejection of the Promise.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of the callback.
     */
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): $Utils.JsPromise<T | TResult>
    /**
     * Attaches a callback that is invoked when the Promise is settled (fulfilled or rejected). The
     * resolved value cannot be modified from the callback.
     * @param onfinally The callback to execute when the Promise is settled (fulfilled or rejected).
     * @returns A Promise for the completion of the callback.
     */
    finally(onfinally?: (() => void) | undefined | null): $Utils.JsPromise<T>
  }




  /**
   * Fields of the WsFriendDuel model
   */
  interface WsFriendDuelFieldRefs {
    readonly code: FieldRef<"WsFriendDuel", 'String'>
    readonly hostGhost: FieldRef<"WsFriendDuel", 'String'>
    readonly hostNick: FieldRef<"WsFriendDuel", 'String'>
    readonly guestGhost: FieldRef<"WsFriendDuel", 'String'>
    readonly guestNick: FieldRef<"WsFriendDuel", 'String'>
    readonly status: FieldRef<"WsFriendDuel", 'String'>
    readonly combatSeed: FieldRef<"WsFriendDuel", 'String'>
    readonly createdAt: FieldRef<"WsFriendDuel", 'DateTime'>
    readonly updatedAt: FieldRef<"WsFriendDuel", 'DateTime'>
  }
    

  // Custom InputTypes
  /**
   * WsFriendDuel findUnique
   */
  export type WsFriendDuelFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the WsFriendDuel
     */
    select?: WsFriendDuelSelect<ExtArgs> | null
    /**
     * Omit specific fields from the WsFriendDuel
     */
    omit?: WsFriendDuelOmit<ExtArgs> | null
    /**
     * Filter, which WsFriendDuel to fetch.
     */
    where: WsFriendDuelWhereUniqueInput
  }

  /**
   * WsFriendDuel findUniqueOrThrow
   */
  export type WsFriendDuelFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the WsFriendDuel
     */
    select?: WsFriendDuelSelect<ExtArgs> | null
    /**
     * Omit specific fields from the WsFriendDuel
     */
    omit?: WsFriendDuelOmit<ExtArgs> | null
    /**
     * Filter, which WsFriendDuel to fetch.
     */
    where: WsFriendDuelWhereUniqueInput
  }

  /**
   * WsFriendDuel findFirst
   */
  export type WsFriendDuelFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the WsFriendDuel
     */
    select?: WsFriendDuelSelect<ExtArgs> | null
    /**
     * Omit specific fields from the WsFriendDuel
     */
    omit?: WsFriendDuelOmit<ExtArgs> | null
    /**
     * Filter, which WsFriendDuel to fetch.
     */
    where?: WsFriendDuelWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of WsFriendDuels to fetch.
     */
    orderBy?: WsFriendDuelOrderByWithRelationInput | WsFriendDuelOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for WsFriendDuels.
     */
    cursor?: WsFriendDuelWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` WsFriendDuels from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` WsFriendDuels.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of WsFriendDuels.
     */
    distinct?: WsFriendDuelScalarFieldEnum | WsFriendDuelScalarFieldEnum[]
  }

  /**
   * WsFriendDuel findFirstOrThrow
   */
  export type WsFriendDuelFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the WsFriendDuel
     */
    select?: WsFriendDuelSelect<ExtArgs> | null
    /**
     * Omit specific fields from the WsFriendDuel
     */
    omit?: WsFriendDuelOmit<ExtArgs> | null
    /**
     * Filter, which WsFriendDuel to fetch.
     */
    where?: WsFriendDuelWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of WsFriendDuels to fetch.
     */
    orderBy?: WsFriendDuelOrderByWithRelationInput | WsFriendDuelOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for WsFriendDuels.
     */
    cursor?: WsFriendDuelWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` WsFriendDuels from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` WsFriendDuels.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of WsFriendDuels.
     */
    distinct?: WsFriendDuelScalarFieldEnum | WsFriendDuelScalarFieldEnum[]
  }

  /**
   * WsFriendDuel findMany
   */
  export type WsFriendDuelFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the WsFriendDuel
     */
    select?: WsFriendDuelSelect<ExtArgs> | null
    /**
     * Omit specific fields from the WsFriendDuel
     */
    omit?: WsFriendDuelOmit<ExtArgs> | null
    /**
     * Filter, which WsFriendDuels to fetch.
     */
    where?: WsFriendDuelWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of WsFriendDuels to fetch.
     */
    orderBy?: WsFriendDuelOrderByWithRelationInput | WsFriendDuelOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing WsFriendDuels.
     */
    cursor?: WsFriendDuelWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` WsFriendDuels from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` WsFriendDuels.
     */
    skip?: number
    distinct?: WsFriendDuelScalarFieldEnum | WsFriendDuelScalarFieldEnum[]
  }

  /**
   * WsFriendDuel create
   */
  export type WsFriendDuelCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the WsFriendDuel
     */
    select?: WsFriendDuelSelect<ExtArgs> | null
    /**
     * Omit specific fields from the WsFriendDuel
     */
    omit?: WsFriendDuelOmit<ExtArgs> | null
    /**
     * The data needed to create a WsFriendDuel.
     */
    data: XOR<WsFriendDuelCreateInput, WsFriendDuelUncheckedCreateInput>
  }

  /**
   * WsFriendDuel createMany
   */
  export type WsFriendDuelCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many WsFriendDuels.
     */
    data: WsFriendDuelCreateManyInput | WsFriendDuelCreateManyInput[]
  }

  /**
   * WsFriendDuel createManyAndReturn
   */
  export type WsFriendDuelCreateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the WsFriendDuel
     */
    select?: WsFriendDuelSelectCreateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the WsFriendDuel
     */
    omit?: WsFriendDuelOmit<ExtArgs> | null
    /**
     * The data used to create many WsFriendDuels.
     */
    data: WsFriendDuelCreateManyInput | WsFriendDuelCreateManyInput[]
  }

  /**
   * WsFriendDuel update
   */
  export type WsFriendDuelUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the WsFriendDuel
     */
    select?: WsFriendDuelSelect<ExtArgs> | null
    /**
     * Omit specific fields from the WsFriendDuel
     */
    omit?: WsFriendDuelOmit<ExtArgs> | null
    /**
     * The data needed to update a WsFriendDuel.
     */
    data: XOR<WsFriendDuelUpdateInput, WsFriendDuelUncheckedUpdateInput>
    /**
     * Choose, which WsFriendDuel to update.
     */
    where: WsFriendDuelWhereUniqueInput
  }

  /**
   * WsFriendDuel updateMany
   */
  export type WsFriendDuelUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update WsFriendDuels.
     */
    data: XOR<WsFriendDuelUpdateManyMutationInput, WsFriendDuelUncheckedUpdateManyInput>
    /**
     * Filter which WsFriendDuels to update
     */
    where?: WsFriendDuelWhereInput
    /**
     * Limit how many WsFriendDuels to update.
     */
    limit?: number
  }

  /**
   * WsFriendDuel updateManyAndReturn
   */
  export type WsFriendDuelUpdateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the WsFriendDuel
     */
    select?: WsFriendDuelSelectUpdateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the WsFriendDuel
     */
    omit?: WsFriendDuelOmit<ExtArgs> | null
    /**
     * The data used to update WsFriendDuels.
     */
    data: XOR<WsFriendDuelUpdateManyMutationInput, WsFriendDuelUncheckedUpdateManyInput>
    /**
     * Filter which WsFriendDuels to update
     */
    where?: WsFriendDuelWhereInput
    /**
     * Limit how many WsFriendDuels to update.
     */
    limit?: number
  }

  /**
   * WsFriendDuel upsert
   */
  export type WsFriendDuelUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the WsFriendDuel
     */
    select?: WsFriendDuelSelect<ExtArgs> | null
    /**
     * Omit specific fields from the WsFriendDuel
     */
    omit?: WsFriendDuelOmit<ExtArgs> | null
    /**
     * The filter to search for the WsFriendDuel to update in case it exists.
     */
    where: WsFriendDuelWhereUniqueInput
    /**
     * In case the WsFriendDuel found by the `where` argument doesn't exist, create a new WsFriendDuel with this data.
     */
    create: XOR<WsFriendDuelCreateInput, WsFriendDuelUncheckedCreateInput>
    /**
     * In case the WsFriendDuel was found with the provided `where` argument, update it with this data.
     */
    update: XOR<WsFriendDuelUpdateInput, WsFriendDuelUncheckedUpdateInput>
  }

  /**
   * WsFriendDuel delete
   */
  export type WsFriendDuelDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the WsFriendDuel
     */
    select?: WsFriendDuelSelect<ExtArgs> | null
    /**
     * Omit specific fields from the WsFriendDuel
     */
    omit?: WsFriendDuelOmit<ExtArgs> | null
    /**
     * Filter which WsFriendDuel to delete.
     */
    where: WsFriendDuelWhereUniqueInput
  }

  /**
   * WsFriendDuel deleteMany
   */
  export type WsFriendDuelDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which WsFriendDuels to delete
     */
    where?: WsFriendDuelWhereInput
    /**
     * Limit how many WsFriendDuels to delete.
     */
    limit?: number
  }

  /**
   * WsFriendDuel without action
   */
  export type WsFriendDuelDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the WsFriendDuel
     */
    select?: WsFriendDuelSelect<ExtArgs> | null
    /**
     * Omit specific fields from the WsFriendDuel
     */
    omit?: WsFriendDuelOmit<ExtArgs> | null
  }


  /**
   * Model WsCosmetic
   */

  export type AggregateWsCosmetic = {
    _count: WsCosmeticCountAggregateOutputType | null
    _min: WsCosmeticMinAggregateOutputType | null
    _max: WsCosmeticMaxAggregateOutputType | null
  }

  export type WsCosmeticMinAggregateOutputType = {
    userId: string | null
    item: string | null
    source: string | null
  }

  export type WsCosmeticMaxAggregateOutputType = {
    userId: string | null
    item: string | null
    source: string | null
  }

  export type WsCosmeticCountAggregateOutputType = {
    userId: number
    item: number
    source: number
    _all: number
  }


  export type WsCosmeticMinAggregateInputType = {
    userId?: true
    item?: true
    source?: true
  }

  export type WsCosmeticMaxAggregateInputType = {
    userId?: true
    item?: true
    source?: true
  }

  export type WsCosmeticCountAggregateInputType = {
    userId?: true
    item?: true
    source?: true
    _all?: true
  }

  export type WsCosmeticAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which WsCosmetic to aggregate.
     */
    where?: WsCosmeticWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of WsCosmetics to fetch.
     */
    orderBy?: WsCosmeticOrderByWithRelationInput | WsCosmeticOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: WsCosmeticWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` WsCosmetics from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` WsCosmetics.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned WsCosmetics
    **/
    _count?: true | WsCosmeticCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: WsCosmeticMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: WsCosmeticMaxAggregateInputType
  }

  export type GetWsCosmeticAggregateType<T extends WsCosmeticAggregateArgs> = {
        [P in keyof T & keyof AggregateWsCosmetic]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateWsCosmetic[P]>
      : GetScalarType<T[P], AggregateWsCosmetic[P]>
  }




  export type WsCosmeticGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: WsCosmeticWhereInput
    orderBy?: WsCosmeticOrderByWithAggregationInput | WsCosmeticOrderByWithAggregationInput[]
    by: WsCosmeticScalarFieldEnum[] | WsCosmeticScalarFieldEnum
    having?: WsCosmeticScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: WsCosmeticCountAggregateInputType | true
    _min?: WsCosmeticMinAggregateInputType
    _max?: WsCosmeticMaxAggregateInputType
  }

  export type WsCosmeticGroupByOutputType = {
    userId: string
    item: string
    source: string
    _count: WsCosmeticCountAggregateOutputType | null
    _min: WsCosmeticMinAggregateOutputType | null
    _max: WsCosmeticMaxAggregateOutputType | null
  }

  type GetWsCosmeticGroupByPayload<T extends WsCosmeticGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<WsCosmeticGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof WsCosmeticGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], WsCosmeticGroupByOutputType[P]>
            : GetScalarType<T[P], WsCosmeticGroupByOutputType[P]>
        }
      >
    >


  export type WsCosmeticSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    userId?: boolean
    item?: boolean
    source?: boolean
  }, ExtArgs["result"]["wsCosmetic"]>

  export type WsCosmeticSelectCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    userId?: boolean
    item?: boolean
    source?: boolean
  }, ExtArgs["result"]["wsCosmetic"]>

  export type WsCosmeticSelectUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    userId?: boolean
    item?: boolean
    source?: boolean
  }, ExtArgs["result"]["wsCosmetic"]>

  export type WsCosmeticSelectScalar = {
    userId?: boolean
    item?: boolean
    source?: boolean
  }

  export type WsCosmeticOmit<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetOmit<"userId" | "item" | "source", ExtArgs["result"]["wsCosmetic"]>

  export type $WsCosmeticPayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "WsCosmetic"
    objects: {}
    scalars: $Extensions.GetPayloadResult<{
      userId: string
      item: string
      source: string
    }, ExtArgs["result"]["wsCosmetic"]>
    composites: {}
  }

  type WsCosmeticGetPayload<S extends boolean | null | undefined | WsCosmeticDefaultArgs> = $Result.GetResult<Prisma.$WsCosmeticPayload, S>

  type WsCosmeticCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> =
    Omit<WsCosmeticFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
      select?: WsCosmeticCountAggregateInputType | true
    }

  export interface WsCosmeticDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['WsCosmetic'], meta: { name: 'WsCosmetic' } }
    /**
     * Find zero or one WsCosmetic that matches the filter.
     * @param {WsCosmeticFindUniqueArgs} args - Arguments to find a WsCosmetic
     * @example
     * // Get one WsCosmetic
     * const wsCosmetic = await prisma.wsCosmetic.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends WsCosmeticFindUniqueArgs>(args: SelectSubset<T, WsCosmeticFindUniqueArgs<ExtArgs>>): Prisma__WsCosmeticClient<$Result.GetResult<Prisma.$WsCosmeticPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find one WsCosmetic that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {WsCosmeticFindUniqueOrThrowArgs} args - Arguments to find a WsCosmetic
     * @example
     * // Get one WsCosmetic
     * const wsCosmetic = await prisma.wsCosmetic.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends WsCosmeticFindUniqueOrThrowArgs>(args: SelectSubset<T, WsCosmeticFindUniqueOrThrowArgs<ExtArgs>>): Prisma__WsCosmeticClient<$Result.GetResult<Prisma.$WsCosmeticPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first WsCosmetic that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {WsCosmeticFindFirstArgs} args - Arguments to find a WsCosmetic
     * @example
     * // Get one WsCosmetic
     * const wsCosmetic = await prisma.wsCosmetic.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends WsCosmeticFindFirstArgs>(args?: SelectSubset<T, WsCosmeticFindFirstArgs<ExtArgs>>): Prisma__WsCosmeticClient<$Result.GetResult<Prisma.$WsCosmeticPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first WsCosmetic that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {WsCosmeticFindFirstOrThrowArgs} args - Arguments to find a WsCosmetic
     * @example
     * // Get one WsCosmetic
     * const wsCosmetic = await prisma.wsCosmetic.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends WsCosmeticFindFirstOrThrowArgs>(args?: SelectSubset<T, WsCosmeticFindFirstOrThrowArgs<ExtArgs>>): Prisma__WsCosmeticClient<$Result.GetResult<Prisma.$WsCosmeticPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find zero or more WsCosmetics that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {WsCosmeticFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all WsCosmetics
     * const wsCosmetics = await prisma.wsCosmetic.findMany()
     * 
     * // Get first 10 WsCosmetics
     * const wsCosmetics = await prisma.wsCosmetic.findMany({ take: 10 })
     * 
     * // Only select the `userId`
     * const wsCosmeticWithUserIdOnly = await prisma.wsCosmetic.findMany({ select: { userId: true } })
     * 
     */
    findMany<T extends WsCosmeticFindManyArgs>(args?: SelectSubset<T, WsCosmeticFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$WsCosmeticPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>

    /**
     * Create a WsCosmetic.
     * @param {WsCosmeticCreateArgs} args - Arguments to create a WsCosmetic.
     * @example
     * // Create one WsCosmetic
     * const WsCosmetic = await prisma.wsCosmetic.create({
     *   data: {
     *     // ... data to create a WsCosmetic
     *   }
     * })
     * 
     */
    create<T extends WsCosmeticCreateArgs>(args: SelectSubset<T, WsCosmeticCreateArgs<ExtArgs>>): Prisma__WsCosmeticClient<$Result.GetResult<Prisma.$WsCosmeticPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Create many WsCosmetics.
     * @param {WsCosmeticCreateManyArgs} args - Arguments to create many WsCosmetics.
     * @example
     * // Create many WsCosmetics
     * const wsCosmetic = await prisma.wsCosmetic.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends WsCosmeticCreateManyArgs>(args?: SelectSubset<T, WsCosmeticCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create many WsCosmetics and returns the data saved in the database.
     * @param {WsCosmeticCreateManyAndReturnArgs} args - Arguments to create many WsCosmetics.
     * @example
     * // Create many WsCosmetics
     * const wsCosmetic = await prisma.wsCosmetic.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Create many WsCosmetics and only return the `userId`
     * const wsCosmeticWithUserIdOnly = await prisma.wsCosmetic.createManyAndReturn({
     *   select: { userId: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    createManyAndReturn<T extends WsCosmeticCreateManyAndReturnArgs>(args?: SelectSubset<T, WsCosmeticCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$WsCosmeticPayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>

    /**
     * Delete a WsCosmetic.
     * @param {WsCosmeticDeleteArgs} args - Arguments to delete one WsCosmetic.
     * @example
     * // Delete one WsCosmetic
     * const WsCosmetic = await prisma.wsCosmetic.delete({
     *   where: {
     *     // ... filter to delete one WsCosmetic
     *   }
     * })
     * 
     */
    delete<T extends WsCosmeticDeleteArgs>(args: SelectSubset<T, WsCosmeticDeleteArgs<ExtArgs>>): Prisma__WsCosmeticClient<$Result.GetResult<Prisma.$WsCosmeticPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Update one WsCosmetic.
     * @param {WsCosmeticUpdateArgs} args - Arguments to update one WsCosmetic.
     * @example
     * // Update one WsCosmetic
     * const wsCosmetic = await prisma.wsCosmetic.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends WsCosmeticUpdateArgs>(args: SelectSubset<T, WsCosmeticUpdateArgs<ExtArgs>>): Prisma__WsCosmeticClient<$Result.GetResult<Prisma.$WsCosmeticPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Delete zero or more WsCosmetics.
     * @param {WsCosmeticDeleteManyArgs} args - Arguments to filter WsCosmetics to delete.
     * @example
     * // Delete a few WsCosmetics
     * const { count } = await prisma.wsCosmetic.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends WsCosmeticDeleteManyArgs>(args?: SelectSubset<T, WsCosmeticDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more WsCosmetics.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {WsCosmeticUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many WsCosmetics
     * const wsCosmetic = await prisma.wsCosmetic.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends WsCosmeticUpdateManyArgs>(args: SelectSubset<T, WsCosmeticUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more WsCosmetics and returns the data updated in the database.
     * @param {WsCosmeticUpdateManyAndReturnArgs} args - Arguments to update many WsCosmetics.
     * @example
     * // Update many WsCosmetics
     * const wsCosmetic = await prisma.wsCosmetic.updateManyAndReturn({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Update zero or more WsCosmetics and only return the `userId`
     * const wsCosmeticWithUserIdOnly = await prisma.wsCosmetic.updateManyAndReturn({
     *   select: { userId: true },
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    updateManyAndReturn<T extends WsCosmeticUpdateManyAndReturnArgs>(args: SelectSubset<T, WsCosmeticUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$WsCosmeticPayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>

    /**
     * Create or update one WsCosmetic.
     * @param {WsCosmeticUpsertArgs} args - Arguments to update or create a WsCosmetic.
     * @example
     * // Update or create a WsCosmetic
     * const wsCosmetic = await prisma.wsCosmetic.upsert({
     *   create: {
     *     // ... data to create a WsCosmetic
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the WsCosmetic we want to update
     *   }
     * })
     */
    upsert<T extends WsCosmeticUpsertArgs>(args: SelectSubset<T, WsCosmeticUpsertArgs<ExtArgs>>): Prisma__WsCosmeticClient<$Result.GetResult<Prisma.$WsCosmeticPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>


    /**
     * Count the number of WsCosmetics.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {WsCosmeticCountArgs} args - Arguments to filter WsCosmetics to count.
     * @example
     * // Count the number of WsCosmetics
     * const count = await prisma.wsCosmetic.count({
     *   where: {
     *     // ... the filter for the WsCosmetics we want to count
     *   }
     * })
    **/
    count<T extends WsCosmeticCountArgs>(
      args?: Subset<T, WsCosmeticCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], WsCosmeticCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a WsCosmetic.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {WsCosmeticAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
     * @example
     * // Ordered by age ascending
     * // Where email contains prisma.io
     * // Limited to the 10 users
     * const aggregations = await prisma.user.aggregate({
     *   _avg: {
     *     age: true,
     *   },
     *   where: {
     *     email: {
     *       contains: "prisma.io",
     *     },
     *   },
     *   orderBy: {
     *     age: "asc",
     *   },
     *   take: 10,
     * })
    **/
    aggregate<T extends WsCosmeticAggregateArgs>(args: Subset<T, WsCosmeticAggregateArgs>): Prisma.PrismaPromise<GetWsCosmeticAggregateType<T>>

    /**
     * Group by WsCosmetic.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {WsCosmeticGroupByArgs} args - Group by arguments.
     * @example
     * // Group by city, order by createdAt, get count
     * const result = await prisma.user.groupBy({
     *   by: ['city', 'createdAt'],
     *   orderBy: {
     *     createdAt: true
     *   },
     *   _count: {
     *     _all: true
     *   },
     * })
     * 
    **/
    groupBy<
      T extends WsCosmeticGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: WsCosmeticGroupByArgs['orderBy'] }
        : { orderBy?: WsCosmeticGroupByArgs['orderBy'] },
      OrderFields extends ExcludeUnderscoreKeys<Keys<MaybeTupleToUnion<T['orderBy']>>>,
      ByFields extends MaybeTupleToUnion<T['by']>,
      ByValid extends Has<ByFields, OrderFields>,
      HavingFields extends GetHavingFields<T['having']>,
      HavingValid extends Has<ByFields, HavingFields>,
      ByEmpty extends T['by'] extends never[] ? True : False,
      InputErrors extends ByEmpty extends True
      ? `Error: "by" must not be empty.`
      : HavingValid extends False
      ? {
          [P in HavingFields]: P extends ByFields
            ? never
            : P extends string
            ? `Error: Field "${P}" used in "having" needs to be provided in "by".`
            : [
                Error,
                'Field ',
                P,
                ` in "having" needs to be provided in "by"`,
              ]
        }[HavingFields]
      : 'take' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "take", you also need to provide "orderBy"'
      : 'skip' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "skip", you also need to provide "orderBy"'
      : ByValid extends True
      ? {}
      : {
          [P in OrderFields]: P extends ByFields
            ? never
            : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
        }[OrderFields]
    >(args: SubsetIntersection<T, WsCosmeticGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetWsCosmeticGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the WsCosmetic model
   */
  readonly fields: WsCosmeticFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for WsCosmetic.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__WsCosmeticClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    /**
     * Attaches callbacks for the resolution and/or rejection of the Promise.
     * @param onfulfilled The callback to execute when the Promise is resolved.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of which ever callback is executed.
     */
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): $Utils.JsPromise<TResult1 | TResult2>
    /**
     * Attaches a callback for only the rejection of the Promise.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of the callback.
     */
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): $Utils.JsPromise<T | TResult>
    /**
     * Attaches a callback that is invoked when the Promise is settled (fulfilled or rejected). The
     * resolved value cannot be modified from the callback.
     * @param onfinally The callback to execute when the Promise is settled (fulfilled or rejected).
     * @returns A Promise for the completion of the callback.
     */
    finally(onfinally?: (() => void) | undefined | null): $Utils.JsPromise<T>
  }




  /**
   * Fields of the WsCosmetic model
   */
  interface WsCosmeticFieldRefs {
    readonly userId: FieldRef<"WsCosmetic", 'String'>
    readonly item: FieldRef<"WsCosmetic", 'String'>
    readonly source: FieldRef<"WsCosmetic", 'String'>
  }
    

  // Custom InputTypes
  /**
   * WsCosmetic findUnique
   */
  export type WsCosmeticFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the WsCosmetic
     */
    select?: WsCosmeticSelect<ExtArgs> | null
    /**
     * Omit specific fields from the WsCosmetic
     */
    omit?: WsCosmeticOmit<ExtArgs> | null
    /**
     * Filter, which WsCosmetic to fetch.
     */
    where: WsCosmeticWhereUniqueInput
  }

  /**
   * WsCosmetic findUniqueOrThrow
   */
  export type WsCosmeticFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the WsCosmetic
     */
    select?: WsCosmeticSelect<ExtArgs> | null
    /**
     * Omit specific fields from the WsCosmetic
     */
    omit?: WsCosmeticOmit<ExtArgs> | null
    /**
     * Filter, which WsCosmetic to fetch.
     */
    where: WsCosmeticWhereUniqueInput
  }

  /**
   * WsCosmetic findFirst
   */
  export type WsCosmeticFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the WsCosmetic
     */
    select?: WsCosmeticSelect<ExtArgs> | null
    /**
     * Omit specific fields from the WsCosmetic
     */
    omit?: WsCosmeticOmit<ExtArgs> | null
    /**
     * Filter, which WsCosmetic to fetch.
     */
    where?: WsCosmeticWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of WsCosmetics to fetch.
     */
    orderBy?: WsCosmeticOrderByWithRelationInput | WsCosmeticOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for WsCosmetics.
     */
    cursor?: WsCosmeticWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` WsCosmetics from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` WsCosmetics.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of WsCosmetics.
     */
    distinct?: WsCosmeticScalarFieldEnum | WsCosmeticScalarFieldEnum[]
  }

  /**
   * WsCosmetic findFirstOrThrow
   */
  export type WsCosmeticFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the WsCosmetic
     */
    select?: WsCosmeticSelect<ExtArgs> | null
    /**
     * Omit specific fields from the WsCosmetic
     */
    omit?: WsCosmeticOmit<ExtArgs> | null
    /**
     * Filter, which WsCosmetic to fetch.
     */
    where?: WsCosmeticWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of WsCosmetics to fetch.
     */
    orderBy?: WsCosmeticOrderByWithRelationInput | WsCosmeticOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for WsCosmetics.
     */
    cursor?: WsCosmeticWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` WsCosmetics from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` WsCosmetics.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of WsCosmetics.
     */
    distinct?: WsCosmeticScalarFieldEnum | WsCosmeticScalarFieldEnum[]
  }

  /**
   * WsCosmetic findMany
   */
  export type WsCosmeticFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the WsCosmetic
     */
    select?: WsCosmeticSelect<ExtArgs> | null
    /**
     * Omit specific fields from the WsCosmetic
     */
    omit?: WsCosmeticOmit<ExtArgs> | null
    /**
     * Filter, which WsCosmetics to fetch.
     */
    where?: WsCosmeticWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of WsCosmetics to fetch.
     */
    orderBy?: WsCosmeticOrderByWithRelationInput | WsCosmeticOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing WsCosmetics.
     */
    cursor?: WsCosmeticWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` WsCosmetics from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` WsCosmetics.
     */
    skip?: number
    distinct?: WsCosmeticScalarFieldEnum | WsCosmeticScalarFieldEnum[]
  }

  /**
   * WsCosmetic create
   */
  export type WsCosmeticCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the WsCosmetic
     */
    select?: WsCosmeticSelect<ExtArgs> | null
    /**
     * Omit specific fields from the WsCosmetic
     */
    omit?: WsCosmeticOmit<ExtArgs> | null
    /**
     * The data needed to create a WsCosmetic.
     */
    data: XOR<WsCosmeticCreateInput, WsCosmeticUncheckedCreateInput>
  }

  /**
   * WsCosmetic createMany
   */
  export type WsCosmeticCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many WsCosmetics.
     */
    data: WsCosmeticCreateManyInput | WsCosmeticCreateManyInput[]
  }

  /**
   * WsCosmetic createManyAndReturn
   */
  export type WsCosmeticCreateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the WsCosmetic
     */
    select?: WsCosmeticSelectCreateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the WsCosmetic
     */
    omit?: WsCosmeticOmit<ExtArgs> | null
    /**
     * The data used to create many WsCosmetics.
     */
    data: WsCosmeticCreateManyInput | WsCosmeticCreateManyInput[]
  }

  /**
   * WsCosmetic update
   */
  export type WsCosmeticUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the WsCosmetic
     */
    select?: WsCosmeticSelect<ExtArgs> | null
    /**
     * Omit specific fields from the WsCosmetic
     */
    omit?: WsCosmeticOmit<ExtArgs> | null
    /**
     * The data needed to update a WsCosmetic.
     */
    data: XOR<WsCosmeticUpdateInput, WsCosmeticUncheckedUpdateInput>
    /**
     * Choose, which WsCosmetic to update.
     */
    where: WsCosmeticWhereUniqueInput
  }

  /**
   * WsCosmetic updateMany
   */
  export type WsCosmeticUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update WsCosmetics.
     */
    data: XOR<WsCosmeticUpdateManyMutationInput, WsCosmeticUncheckedUpdateManyInput>
    /**
     * Filter which WsCosmetics to update
     */
    where?: WsCosmeticWhereInput
    /**
     * Limit how many WsCosmetics to update.
     */
    limit?: number
  }

  /**
   * WsCosmetic updateManyAndReturn
   */
  export type WsCosmeticUpdateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the WsCosmetic
     */
    select?: WsCosmeticSelectUpdateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the WsCosmetic
     */
    omit?: WsCosmeticOmit<ExtArgs> | null
    /**
     * The data used to update WsCosmetics.
     */
    data: XOR<WsCosmeticUpdateManyMutationInput, WsCosmeticUncheckedUpdateManyInput>
    /**
     * Filter which WsCosmetics to update
     */
    where?: WsCosmeticWhereInput
    /**
     * Limit how many WsCosmetics to update.
     */
    limit?: number
  }

  /**
   * WsCosmetic upsert
   */
  export type WsCosmeticUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the WsCosmetic
     */
    select?: WsCosmeticSelect<ExtArgs> | null
    /**
     * Omit specific fields from the WsCosmetic
     */
    omit?: WsCosmeticOmit<ExtArgs> | null
    /**
     * The filter to search for the WsCosmetic to update in case it exists.
     */
    where: WsCosmeticWhereUniqueInput
    /**
     * In case the WsCosmetic found by the `where` argument doesn't exist, create a new WsCosmetic with this data.
     */
    create: XOR<WsCosmeticCreateInput, WsCosmeticUncheckedCreateInput>
    /**
     * In case the WsCosmetic was found with the provided `where` argument, update it with this data.
     */
    update: XOR<WsCosmeticUpdateInput, WsCosmeticUncheckedUpdateInput>
  }

  /**
   * WsCosmetic delete
   */
  export type WsCosmeticDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the WsCosmetic
     */
    select?: WsCosmeticSelect<ExtArgs> | null
    /**
     * Omit specific fields from the WsCosmetic
     */
    omit?: WsCosmeticOmit<ExtArgs> | null
    /**
     * Filter which WsCosmetic to delete.
     */
    where: WsCosmeticWhereUniqueInput
  }

  /**
   * WsCosmetic deleteMany
   */
  export type WsCosmeticDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which WsCosmetics to delete
     */
    where?: WsCosmeticWhereInput
    /**
     * Limit how many WsCosmetics to delete.
     */
    limit?: number
  }

  /**
   * WsCosmetic without action
   */
  export type WsCosmeticDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the WsCosmetic
     */
    select?: WsCosmeticSelect<ExtArgs> | null
    /**
     * Omit specific fields from the WsCosmetic
     */
    omit?: WsCosmeticOmit<ExtArgs> | null
  }


  /**
   * Model WsCardStat
   */

  export type AggregateWsCardStat = {
    _count: WsCardStatCountAggregateOutputType | null
    _avg: WsCardStatAvgAggregateOutputType | null
    _sum: WsCardStatSumAggregateOutputType | null
    _min: WsCardStatMinAggregateOutputType | null
    _max: WsCardStatMaxAggregateOutputType | null
  }

  export type WsCardStatAvgAggregateOutputType = {
    plays: number | null
    wins: number | null
    weight: number | null
  }

  export type WsCardStatSumAggregateOutputType = {
    plays: number | null
    wins: number | null
    weight: number | null
  }

  export type WsCardStatMinAggregateOutputType = {
    cardId: string | null
    week: string | null
    plays: number | null
    wins: number | null
    weight: number | null
  }

  export type WsCardStatMaxAggregateOutputType = {
    cardId: string | null
    week: string | null
    plays: number | null
    wins: number | null
    weight: number | null
  }

  export type WsCardStatCountAggregateOutputType = {
    cardId: number
    week: number
    plays: number
    wins: number
    weight: number
    _all: number
  }


  export type WsCardStatAvgAggregateInputType = {
    plays?: true
    wins?: true
    weight?: true
  }

  export type WsCardStatSumAggregateInputType = {
    plays?: true
    wins?: true
    weight?: true
  }

  export type WsCardStatMinAggregateInputType = {
    cardId?: true
    week?: true
    plays?: true
    wins?: true
    weight?: true
  }

  export type WsCardStatMaxAggregateInputType = {
    cardId?: true
    week?: true
    plays?: true
    wins?: true
    weight?: true
  }

  export type WsCardStatCountAggregateInputType = {
    cardId?: true
    week?: true
    plays?: true
    wins?: true
    weight?: true
    _all?: true
  }

  export type WsCardStatAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which WsCardStat to aggregate.
     */
    where?: WsCardStatWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of WsCardStats to fetch.
     */
    orderBy?: WsCardStatOrderByWithRelationInput | WsCardStatOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: WsCardStatWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` WsCardStats from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` WsCardStats.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned WsCardStats
    **/
    _count?: true | WsCardStatCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to average
    **/
    _avg?: WsCardStatAvgAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to sum
    **/
    _sum?: WsCardStatSumAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: WsCardStatMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: WsCardStatMaxAggregateInputType
  }

  export type GetWsCardStatAggregateType<T extends WsCardStatAggregateArgs> = {
        [P in keyof T & keyof AggregateWsCardStat]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateWsCardStat[P]>
      : GetScalarType<T[P], AggregateWsCardStat[P]>
  }




  export type WsCardStatGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: WsCardStatWhereInput
    orderBy?: WsCardStatOrderByWithAggregationInput | WsCardStatOrderByWithAggregationInput[]
    by: WsCardStatScalarFieldEnum[] | WsCardStatScalarFieldEnum
    having?: WsCardStatScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: WsCardStatCountAggregateInputType | true
    _avg?: WsCardStatAvgAggregateInputType
    _sum?: WsCardStatSumAggregateInputType
    _min?: WsCardStatMinAggregateInputType
    _max?: WsCardStatMaxAggregateInputType
  }

  export type WsCardStatGroupByOutputType = {
    cardId: string
    week: string
    plays: number
    wins: number
    weight: number
    _count: WsCardStatCountAggregateOutputType | null
    _avg: WsCardStatAvgAggregateOutputType | null
    _sum: WsCardStatSumAggregateOutputType | null
    _min: WsCardStatMinAggregateOutputType | null
    _max: WsCardStatMaxAggregateOutputType | null
  }

  type GetWsCardStatGroupByPayload<T extends WsCardStatGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<WsCardStatGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof WsCardStatGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], WsCardStatGroupByOutputType[P]>
            : GetScalarType<T[P], WsCardStatGroupByOutputType[P]>
        }
      >
    >


  export type WsCardStatSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    cardId?: boolean
    week?: boolean
    plays?: boolean
    wins?: boolean
    weight?: boolean
  }, ExtArgs["result"]["wsCardStat"]>

  export type WsCardStatSelectCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    cardId?: boolean
    week?: boolean
    plays?: boolean
    wins?: boolean
    weight?: boolean
  }, ExtArgs["result"]["wsCardStat"]>

  export type WsCardStatSelectUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    cardId?: boolean
    week?: boolean
    plays?: boolean
    wins?: boolean
    weight?: boolean
  }, ExtArgs["result"]["wsCardStat"]>

  export type WsCardStatSelectScalar = {
    cardId?: boolean
    week?: boolean
    plays?: boolean
    wins?: boolean
    weight?: boolean
  }

  export type WsCardStatOmit<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetOmit<"cardId" | "week" | "plays" | "wins" | "weight", ExtArgs["result"]["wsCardStat"]>

  export type $WsCardStatPayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "WsCardStat"
    objects: {}
    scalars: $Extensions.GetPayloadResult<{
      cardId: string
      week: string
      plays: number
      wins: number
      weight: number
    }, ExtArgs["result"]["wsCardStat"]>
    composites: {}
  }

  type WsCardStatGetPayload<S extends boolean | null | undefined | WsCardStatDefaultArgs> = $Result.GetResult<Prisma.$WsCardStatPayload, S>

  type WsCardStatCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> =
    Omit<WsCardStatFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
      select?: WsCardStatCountAggregateInputType | true
    }

  export interface WsCardStatDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['WsCardStat'], meta: { name: 'WsCardStat' } }
    /**
     * Find zero or one WsCardStat that matches the filter.
     * @param {WsCardStatFindUniqueArgs} args - Arguments to find a WsCardStat
     * @example
     * // Get one WsCardStat
     * const wsCardStat = await prisma.wsCardStat.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends WsCardStatFindUniqueArgs>(args: SelectSubset<T, WsCardStatFindUniqueArgs<ExtArgs>>): Prisma__WsCardStatClient<$Result.GetResult<Prisma.$WsCardStatPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find one WsCardStat that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {WsCardStatFindUniqueOrThrowArgs} args - Arguments to find a WsCardStat
     * @example
     * // Get one WsCardStat
     * const wsCardStat = await prisma.wsCardStat.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends WsCardStatFindUniqueOrThrowArgs>(args: SelectSubset<T, WsCardStatFindUniqueOrThrowArgs<ExtArgs>>): Prisma__WsCardStatClient<$Result.GetResult<Prisma.$WsCardStatPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first WsCardStat that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {WsCardStatFindFirstArgs} args - Arguments to find a WsCardStat
     * @example
     * // Get one WsCardStat
     * const wsCardStat = await prisma.wsCardStat.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends WsCardStatFindFirstArgs>(args?: SelectSubset<T, WsCardStatFindFirstArgs<ExtArgs>>): Prisma__WsCardStatClient<$Result.GetResult<Prisma.$WsCardStatPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first WsCardStat that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {WsCardStatFindFirstOrThrowArgs} args - Arguments to find a WsCardStat
     * @example
     * // Get one WsCardStat
     * const wsCardStat = await prisma.wsCardStat.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends WsCardStatFindFirstOrThrowArgs>(args?: SelectSubset<T, WsCardStatFindFirstOrThrowArgs<ExtArgs>>): Prisma__WsCardStatClient<$Result.GetResult<Prisma.$WsCardStatPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find zero or more WsCardStats that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {WsCardStatFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all WsCardStats
     * const wsCardStats = await prisma.wsCardStat.findMany()
     * 
     * // Get first 10 WsCardStats
     * const wsCardStats = await prisma.wsCardStat.findMany({ take: 10 })
     * 
     * // Only select the `cardId`
     * const wsCardStatWithCardIdOnly = await prisma.wsCardStat.findMany({ select: { cardId: true } })
     * 
     */
    findMany<T extends WsCardStatFindManyArgs>(args?: SelectSubset<T, WsCardStatFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$WsCardStatPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>

    /**
     * Create a WsCardStat.
     * @param {WsCardStatCreateArgs} args - Arguments to create a WsCardStat.
     * @example
     * // Create one WsCardStat
     * const WsCardStat = await prisma.wsCardStat.create({
     *   data: {
     *     // ... data to create a WsCardStat
     *   }
     * })
     * 
     */
    create<T extends WsCardStatCreateArgs>(args: SelectSubset<T, WsCardStatCreateArgs<ExtArgs>>): Prisma__WsCardStatClient<$Result.GetResult<Prisma.$WsCardStatPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Create many WsCardStats.
     * @param {WsCardStatCreateManyArgs} args - Arguments to create many WsCardStats.
     * @example
     * // Create many WsCardStats
     * const wsCardStat = await prisma.wsCardStat.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends WsCardStatCreateManyArgs>(args?: SelectSubset<T, WsCardStatCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create many WsCardStats and returns the data saved in the database.
     * @param {WsCardStatCreateManyAndReturnArgs} args - Arguments to create many WsCardStats.
     * @example
     * // Create many WsCardStats
     * const wsCardStat = await prisma.wsCardStat.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Create many WsCardStats and only return the `cardId`
     * const wsCardStatWithCardIdOnly = await prisma.wsCardStat.createManyAndReturn({
     *   select: { cardId: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    createManyAndReturn<T extends WsCardStatCreateManyAndReturnArgs>(args?: SelectSubset<T, WsCardStatCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$WsCardStatPayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>

    /**
     * Delete a WsCardStat.
     * @param {WsCardStatDeleteArgs} args - Arguments to delete one WsCardStat.
     * @example
     * // Delete one WsCardStat
     * const WsCardStat = await prisma.wsCardStat.delete({
     *   where: {
     *     // ... filter to delete one WsCardStat
     *   }
     * })
     * 
     */
    delete<T extends WsCardStatDeleteArgs>(args: SelectSubset<T, WsCardStatDeleteArgs<ExtArgs>>): Prisma__WsCardStatClient<$Result.GetResult<Prisma.$WsCardStatPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Update one WsCardStat.
     * @param {WsCardStatUpdateArgs} args - Arguments to update one WsCardStat.
     * @example
     * // Update one WsCardStat
     * const wsCardStat = await prisma.wsCardStat.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends WsCardStatUpdateArgs>(args: SelectSubset<T, WsCardStatUpdateArgs<ExtArgs>>): Prisma__WsCardStatClient<$Result.GetResult<Prisma.$WsCardStatPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Delete zero or more WsCardStats.
     * @param {WsCardStatDeleteManyArgs} args - Arguments to filter WsCardStats to delete.
     * @example
     * // Delete a few WsCardStats
     * const { count } = await prisma.wsCardStat.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends WsCardStatDeleteManyArgs>(args?: SelectSubset<T, WsCardStatDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more WsCardStats.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {WsCardStatUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many WsCardStats
     * const wsCardStat = await prisma.wsCardStat.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends WsCardStatUpdateManyArgs>(args: SelectSubset<T, WsCardStatUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more WsCardStats and returns the data updated in the database.
     * @param {WsCardStatUpdateManyAndReturnArgs} args - Arguments to update many WsCardStats.
     * @example
     * // Update many WsCardStats
     * const wsCardStat = await prisma.wsCardStat.updateManyAndReturn({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Update zero or more WsCardStats and only return the `cardId`
     * const wsCardStatWithCardIdOnly = await prisma.wsCardStat.updateManyAndReturn({
     *   select: { cardId: true },
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    updateManyAndReturn<T extends WsCardStatUpdateManyAndReturnArgs>(args: SelectSubset<T, WsCardStatUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$WsCardStatPayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>

    /**
     * Create or update one WsCardStat.
     * @param {WsCardStatUpsertArgs} args - Arguments to update or create a WsCardStat.
     * @example
     * // Update or create a WsCardStat
     * const wsCardStat = await prisma.wsCardStat.upsert({
     *   create: {
     *     // ... data to create a WsCardStat
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the WsCardStat we want to update
     *   }
     * })
     */
    upsert<T extends WsCardStatUpsertArgs>(args: SelectSubset<T, WsCardStatUpsertArgs<ExtArgs>>): Prisma__WsCardStatClient<$Result.GetResult<Prisma.$WsCardStatPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>


    /**
     * Count the number of WsCardStats.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {WsCardStatCountArgs} args - Arguments to filter WsCardStats to count.
     * @example
     * // Count the number of WsCardStats
     * const count = await prisma.wsCardStat.count({
     *   where: {
     *     // ... the filter for the WsCardStats we want to count
     *   }
     * })
    **/
    count<T extends WsCardStatCountArgs>(
      args?: Subset<T, WsCardStatCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], WsCardStatCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a WsCardStat.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {WsCardStatAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
     * @example
     * // Ordered by age ascending
     * // Where email contains prisma.io
     * // Limited to the 10 users
     * const aggregations = await prisma.user.aggregate({
     *   _avg: {
     *     age: true,
     *   },
     *   where: {
     *     email: {
     *       contains: "prisma.io",
     *     },
     *   },
     *   orderBy: {
     *     age: "asc",
     *   },
     *   take: 10,
     * })
    **/
    aggregate<T extends WsCardStatAggregateArgs>(args: Subset<T, WsCardStatAggregateArgs>): Prisma.PrismaPromise<GetWsCardStatAggregateType<T>>

    /**
     * Group by WsCardStat.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {WsCardStatGroupByArgs} args - Group by arguments.
     * @example
     * // Group by city, order by createdAt, get count
     * const result = await prisma.user.groupBy({
     *   by: ['city', 'createdAt'],
     *   orderBy: {
     *     createdAt: true
     *   },
     *   _count: {
     *     _all: true
     *   },
     * })
     * 
    **/
    groupBy<
      T extends WsCardStatGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: WsCardStatGroupByArgs['orderBy'] }
        : { orderBy?: WsCardStatGroupByArgs['orderBy'] },
      OrderFields extends ExcludeUnderscoreKeys<Keys<MaybeTupleToUnion<T['orderBy']>>>,
      ByFields extends MaybeTupleToUnion<T['by']>,
      ByValid extends Has<ByFields, OrderFields>,
      HavingFields extends GetHavingFields<T['having']>,
      HavingValid extends Has<ByFields, HavingFields>,
      ByEmpty extends T['by'] extends never[] ? True : False,
      InputErrors extends ByEmpty extends True
      ? `Error: "by" must not be empty.`
      : HavingValid extends False
      ? {
          [P in HavingFields]: P extends ByFields
            ? never
            : P extends string
            ? `Error: Field "${P}" used in "having" needs to be provided in "by".`
            : [
                Error,
                'Field ',
                P,
                ` in "having" needs to be provided in "by"`,
              ]
        }[HavingFields]
      : 'take' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "take", you also need to provide "orderBy"'
      : 'skip' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "skip", you also need to provide "orderBy"'
      : ByValid extends True
      ? {}
      : {
          [P in OrderFields]: P extends ByFields
            ? never
            : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
        }[OrderFields]
    >(args: SubsetIntersection<T, WsCardStatGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetWsCardStatGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the WsCardStat model
   */
  readonly fields: WsCardStatFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for WsCardStat.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__WsCardStatClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    /**
     * Attaches callbacks for the resolution and/or rejection of the Promise.
     * @param onfulfilled The callback to execute when the Promise is resolved.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of which ever callback is executed.
     */
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): $Utils.JsPromise<TResult1 | TResult2>
    /**
     * Attaches a callback for only the rejection of the Promise.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of the callback.
     */
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): $Utils.JsPromise<T | TResult>
    /**
     * Attaches a callback that is invoked when the Promise is settled (fulfilled or rejected). The
     * resolved value cannot be modified from the callback.
     * @param onfinally The callback to execute when the Promise is settled (fulfilled or rejected).
     * @returns A Promise for the completion of the callback.
     */
    finally(onfinally?: (() => void) | undefined | null): $Utils.JsPromise<T>
  }




  /**
   * Fields of the WsCardStat model
   */
  interface WsCardStatFieldRefs {
    readonly cardId: FieldRef<"WsCardStat", 'String'>
    readonly week: FieldRef<"WsCardStat", 'String'>
    readonly plays: FieldRef<"WsCardStat", 'Int'>
    readonly wins: FieldRef<"WsCardStat", 'Int'>
    readonly weight: FieldRef<"WsCardStat", 'Float'>
  }
    

  // Custom InputTypes
  /**
   * WsCardStat findUnique
   */
  export type WsCardStatFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the WsCardStat
     */
    select?: WsCardStatSelect<ExtArgs> | null
    /**
     * Omit specific fields from the WsCardStat
     */
    omit?: WsCardStatOmit<ExtArgs> | null
    /**
     * Filter, which WsCardStat to fetch.
     */
    where: WsCardStatWhereUniqueInput
  }

  /**
   * WsCardStat findUniqueOrThrow
   */
  export type WsCardStatFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the WsCardStat
     */
    select?: WsCardStatSelect<ExtArgs> | null
    /**
     * Omit specific fields from the WsCardStat
     */
    omit?: WsCardStatOmit<ExtArgs> | null
    /**
     * Filter, which WsCardStat to fetch.
     */
    where: WsCardStatWhereUniqueInput
  }

  /**
   * WsCardStat findFirst
   */
  export type WsCardStatFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the WsCardStat
     */
    select?: WsCardStatSelect<ExtArgs> | null
    /**
     * Omit specific fields from the WsCardStat
     */
    omit?: WsCardStatOmit<ExtArgs> | null
    /**
     * Filter, which WsCardStat to fetch.
     */
    where?: WsCardStatWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of WsCardStats to fetch.
     */
    orderBy?: WsCardStatOrderByWithRelationInput | WsCardStatOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for WsCardStats.
     */
    cursor?: WsCardStatWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` WsCardStats from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` WsCardStats.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of WsCardStats.
     */
    distinct?: WsCardStatScalarFieldEnum | WsCardStatScalarFieldEnum[]
  }

  /**
   * WsCardStat findFirstOrThrow
   */
  export type WsCardStatFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the WsCardStat
     */
    select?: WsCardStatSelect<ExtArgs> | null
    /**
     * Omit specific fields from the WsCardStat
     */
    omit?: WsCardStatOmit<ExtArgs> | null
    /**
     * Filter, which WsCardStat to fetch.
     */
    where?: WsCardStatWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of WsCardStats to fetch.
     */
    orderBy?: WsCardStatOrderByWithRelationInput | WsCardStatOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for WsCardStats.
     */
    cursor?: WsCardStatWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` WsCardStats from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` WsCardStats.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of WsCardStats.
     */
    distinct?: WsCardStatScalarFieldEnum | WsCardStatScalarFieldEnum[]
  }

  /**
   * WsCardStat findMany
   */
  export type WsCardStatFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the WsCardStat
     */
    select?: WsCardStatSelect<ExtArgs> | null
    /**
     * Omit specific fields from the WsCardStat
     */
    omit?: WsCardStatOmit<ExtArgs> | null
    /**
     * Filter, which WsCardStats to fetch.
     */
    where?: WsCardStatWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of WsCardStats to fetch.
     */
    orderBy?: WsCardStatOrderByWithRelationInput | WsCardStatOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing WsCardStats.
     */
    cursor?: WsCardStatWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` WsCardStats from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` WsCardStats.
     */
    skip?: number
    distinct?: WsCardStatScalarFieldEnum | WsCardStatScalarFieldEnum[]
  }

  /**
   * WsCardStat create
   */
  export type WsCardStatCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the WsCardStat
     */
    select?: WsCardStatSelect<ExtArgs> | null
    /**
     * Omit specific fields from the WsCardStat
     */
    omit?: WsCardStatOmit<ExtArgs> | null
    /**
     * The data needed to create a WsCardStat.
     */
    data: XOR<WsCardStatCreateInput, WsCardStatUncheckedCreateInput>
  }

  /**
   * WsCardStat createMany
   */
  export type WsCardStatCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many WsCardStats.
     */
    data: WsCardStatCreateManyInput | WsCardStatCreateManyInput[]
  }

  /**
   * WsCardStat createManyAndReturn
   */
  export type WsCardStatCreateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the WsCardStat
     */
    select?: WsCardStatSelectCreateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the WsCardStat
     */
    omit?: WsCardStatOmit<ExtArgs> | null
    /**
     * The data used to create many WsCardStats.
     */
    data: WsCardStatCreateManyInput | WsCardStatCreateManyInput[]
  }

  /**
   * WsCardStat update
   */
  export type WsCardStatUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the WsCardStat
     */
    select?: WsCardStatSelect<ExtArgs> | null
    /**
     * Omit specific fields from the WsCardStat
     */
    omit?: WsCardStatOmit<ExtArgs> | null
    /**
     * The data needed to update a WsCardStat.
     */
    data: XOR<WsCardStatUpdateInput, WsCardStatUncheckedUpdateInput>
    /**
     * Choose, which WsCardStat to update.
     */
    where: WsCardStatWhereUniqueInput
  }

  /**
   * WsCardStat updateMany
   */
  export type WsCardStatUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update WsCardStats.
     */
    data: XOR<WsCardStatUpdateManyMutationInput, WsCardStatUncheckedUpdateManyInput>
    /**
     * Filter which WsCardStats to update
     */
    where?: WsCardStatWhereInput
    /**
     * Limit how many WsCardStats to update.
     */
    limit?: number
  }

  /**
   * WsCardStat updateManyAndReturn
   */
  export type WsCardStatUpdateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the WsCardStat
     */
    select?: WsCardStatSelectUpdateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the WsCardStat
     */
    omit?: WsCardStatOmit<ExtArgs> | null
    /**
     * The data used to update WsCardStats.
     */
    data: XOR<WsCardStatUpdateManyMutationInput, WsCardStatUncheckedUpdateManyInput>
    /**
     * Filter which WsCardStats to update
     */
    where?: WsCardStatWhereInput
    /**
     * Limit how many WsCardStats to update.
     */
    limit?: number
  }

  /**
   * WsCardStat upsert
   */
  export type WsCardStatUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the WsCardStat
     */
    select?: WsCardStatSelect<ExtArgs> | null
    /**
     * Omit specific fields from the WsCardStat
     */
    omit?: WsCardStatOmit<ExtArgs> | null
    /**
     * The filter to search for the WsCardStat to update in case it exists.
     */
    where: WsCardStatWhereUniqueInput
    /**
     * In case the WsCardStat found by the `where` argument doesn't exist, create a new WsCardStat with this data.
     */
    create: XOR<WsCardStatCreateInput, WsCardStatUncheckedCreateInput>
    /**
     * In case the WsCardStat was found with the provided `where` argument, update it with this data.
     */
    update: XOR<WsCardStatUpdateInput, WsCardStatUncheckedUpdateInput>
  }

  /**
   * WsCardStat delete
   */
  export type WsCardStatDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the WsCardStat
     */
    select?: WsCardStatSelect<ExtArgs> | null
    /**
     * Omit specific fields from the WsCardStat
     */
    omit?: WsCardStatOmit<ExtArgs> | null
    /**
     * Filter which WsCardStat to delete.
     */
    where: WsCardStatWhereUniqueInput
  }

  /**
   * WsCardStat deleteMany
   */
  export type WsCardStatDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which WsCardStats to delete
     */
    where?: WsCardStatWhereInput
    /**
     * Limit how many WsCardStats to delete.
     */
    limit?: number
  }

  /**
   * WsCardStat without action
   */
  export type WsCardStatDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the WsCardStat
     */
    select?: WsCardStatSelect<ExtArgs> | null
    /**
     * Omit specific fields from the WsCardStat
     */
    omit?: WsCardStatOmit<ExtArgs> | null
  }


  /**
   * Enums
   */

  export const TransactionIsolationLevel: {
    Serializable: 'Serializable'
  };

  export type TransactionIsolationLevel = (typeof TransactionIsolationLevel)[keyof typeof TransactionIsolationLevel]


  export const WsUserScalarFieldEnum: {
    id: 'id',
    nick: 'nick',
    mmr: 'mmr',
    lang: 'lang',
    ghostOptOut: 'ghostOptOut',
    rankLvl: 'rankLvl',
    xp: 'xp',
    recoveryCode: 'recoveryCode',
    settings: 'settings',
    createdAt: 'createdAt'
  };

  export type WsUserScalarFieldEnum = (typeof WsUserScalarFieldEnum)[keyof typeof WsUserScalarFieldEnum]


  export const WsSessionScalarFieldEnum: {
    token: 'token',
    userId: 'userId',
    expiresAt: 'expiresAt',
    createdAt: 'createdAt'
  };

  export type WsSessionScalarFieldEnum = (typeof WsSessionScalarFieldEnum)[keyof typeof WsSessionScalarFieldEnum]


  export const WsGhostScalarFieldEnum: {
    id: 'id',
    userId: 'userId',
    userNick: 'userNick',
    cohort: 'cohort',
    mmr: 'mmr',
    snapshot: 'snapshot',
    targeting: 'targeting',
    combatMode: 'combatMode',
    rulesVersion: 'rulesVersion',
    wins: 'wins',
    losses: 'losses',
    createdAt: 'createdAt'
  };

  export type WsGhostScalarFieldEnum = (typeof WsGhostScalarFieldEnum)[keyof typeof WsGhostScalarFieldEnum]


  export const WsLadderScalarFieldEnum: {
    userId: 'userId',
    cohort: 'cohort',
    nick: 'nick',
    trophies: 'trophies',
    score: 'score',
    wins: 'wins',
    hunts: 'hunts',
    updatedAt: 'updatedAt'
  };

  export type WsLadderScalarFieldEnum = (typeof WsLadderScalarFieldEnum)[keyof typeof WsLadderScalarFieldEnum]


  export const WsCohortScalarFieldEnum: {
    id: 'id',
    startsAt: 'startsAt',
    endsAt: 'endsAt'
  };

  export type WsCohortScalarFieldEnum = (typeof WsCohortScalarFieldEnum)[keyof typeof WsCohortScalarFieldEnum]


  export const WsDailyScalarFieldEnum: {
    day: 'day',
    userId: 'userId',
    nick: 'nick',
    score: 'score',
    trophies: 'trophies',
    hunts: 'hunts',
    seed: 'seed',
    heroId: 'heroId',
    updatedAt: 'updatedAt'
  };

  export type WsDailyScalarFieldEnum = (typeof WsDailyScalarFieldEnum)[keyof typeof WsDailyScalarFieldEnum]


  export const WsFriendDuelScalarFieldEnum: {
    code: 'code',
    hostGhost: 'hostGhost',
    hostNick: 'hostNick',
    guestGhost: 'guestGhost',
    guestNick: 'guestNick',
    status: 'status',
    combatSeed: 'combatSeed',
    createdAt: 'createdAt',
    updatedAt: 'updatedAt'
  };

  export type WsFriendDuelScalarFieldEnum = (typeof WsFriendDuelScalarFieldEnum)[keyof typeof WsFriendDuelScalarFieldEnum]


  export const WsCosmeticScalarFieldEnum: {
    userId: 'userId',
    item: 'item',
    source: 'source'
  };

  export type WsCosmeticScalarFieldEnum = (typeof WsCosmeticScalarFieldEnum)[keyof typeof WsCosmeticScalarFieldEnum]


  export const WsCardStatScalarFieldEnum: {
    cardId: 'cardId',
    week: 'week',
    plays: 'plays',
    wins: 'wins',
    weight: 'weight'
  };

  export type WsCardStatScalarFieldEnum = (typeof WsCardStatScalarFieldEnum)[keyof typeof WsCardStatScalarFieldEnum]


  export const SortOrder: {
    asc: 'asc',
    desc: 'desc'
  };

  export type SortOrder = (typeof SortOrder)[keyof typeof SortOrder]


  export const NullsOrder: {
    first: 'first',
    last: 'last'
  };

  export type NullsOrder = (typeof NullsOrder)[keyof typeof NullsOrder]


  /**
   * Field references
   */


  /**
   * Reference to a field of type 'String'
   */
  export type StringFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'String'>
    


  /**
   * Reference to a field of type 'Int'
   */
  export type IntFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'Int'>
    


  /**
   * Reference to a field of type 'Boolean'
   */
  export type BooleanFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'Boolean'>
    


  /**
   * Reference to a field of type 'DateTime'
   */
  export type DateTimeFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'DateTime'>
    


  /**
   * Reference to a field of type 'Float'
   */
  export type FloatFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'Float'>
    
  /**
   * Deep Input Types
   */


  export type WsUserWhereInput = {
    AND?: WsUserWhereInput | WsUserWhereInput[]
    OR?: WsUserWhereInput[]
    NOT?: WsUserWhereInput | WsUserWhereInput[]
    id?: StringFilter<"WsUser"> | string
    nick?: StringFilter<"WsUser"> | string
    mmr?: IntFilter<"WsUser"> | number
    lang?: StringFilter<"WsUser"> | string
    ghostOptOut?: BoolFilter<"WsUser"> | boolean
    rankLvl?: IntFilter<"WsUser"> | number
    xp?: IntFilter<"WsUser"> | number
    recoveryCode?: StringNullableFilter<"WsUser"> | string | null
    settings?: StringNullableFilter<"WsUser"> | string | null
    createdAt?: DateTimeFilter<"WsUser"> | Date | string
  }

  export type WsUserOrderByWithRelationInput = {
    id?: SortOrder
    nick?: SortOrder
    mmr?: SortOrder
    lang?: SortOrder
    ghostOptOut?: SortOrder
    rankLvl?: SortOrder
    xp?: SortOrder
    recoveryCode?: SortOrderInput | SortOrder
    settings?: SortOrderInput | SortOrder
    createdAt?: SortOrder
  }

  export type WsUserWhereUniqueInput = Prisma.AtLeast<{
    id?: string
    nick?: string
    AND?: WsUserWhereInput | WsUserWhereInput[]
    OR?: WsUserWhereInput[]
    NOT?: WsUserWhereInput | WsUserWhereInput[]
    mmr?: IntFilter<"WsUser"> | number
    lang?: StringFilter<"WsUser"> | string
    ghostOptOut?: BoolFilter<"WsUser"> | boolean
    rankLvl?: IntFilter<"WsUser"> | number
    xp?: IntFilter<"WsUser"> | number
    recoveryCode?: StringNullableFilter<"WsUser"> | string | null
    settings?: StringNullableFilter<"WsUser"> | string | null
    createdAt?: DateTimeFilter<"WsUser"> | Date | string
  }, "id" | "nick">

  export type WsUserOrderByWithAggregationInput = {
    id?: SortOrder
    nick?: SortOrder
    mmr?: SortOrder
    lang?: SortOrder
    ghostOptOut?: SortOrder
    rankLvl?: SortOrder
    xp?: SortOrder
    recoveryCode?: SortOrderInput | SortOrder
    settings?: SortOrderInput | SortOrder
    createdAt?: SortOrder
    _count?: WsUserCountOrderByAggregateInput
    _avg?: WsUserAvgOrderByAggregateInput
    _max?: WsUserMaxOrderByAggregateInput
    _min?: WsUserMinOrderByAggregateInput
    _sum?: WsUserSumOrderByAggregateInput
  }

  export type WsUserScalarWhereWithAggregatesInput = {
    AND?: WsUserScalarWhereWithAggregatesInput | WsUserScalarWhereWithAggregatesInput[]
    OR?: WsUserScalarWhereWithAggregatesInput[]
    NOT?: WsUserScalarWhereWithAggregatesInput | WsUserScalarWhereWithAggregatesInput[]
    id?: StringWithAggregatesFilter<"WsUser"> | string
    nick?: StringWithAggregatesFilter<"WsUser"> | string
    mmr?: IntWithAggregatesFilter<"WsUser"> | number
    lang?: StringWithAggregatesFilter<"WsUser"> | string
    ghostOptOut?: BoolWithAggregatesFilter<"WsUser"> | boolean
    rankLvl?: IntWithAggregatesFilter<"WsUser"> | number
    xp?: IntWithAggregatesFilter<"WsUser"> | number
    recoveryCode?: StringNullableWithAggregatesFilter<"WsUser"> | string | null
    settings?: StringNullableWithAggregatesFilter<"WsUser"> | string | null
    createdAt?: DateTimeWithAggregatesFilter<"WsUser"> | Date | string
  }

  export type WsSessionWhereInput = {
    AND?: WsSessionWhereInput | WsSessionWhereInput[]
    OR?: WsSessionWhereInput[]
    NOT?: WsSessionWhereInput | WsSessionWhereInput[]
    token?: StringFilter<"WsSession"> | string
    userId?: StringFilter<"WsSession"> | string
    expiresAt?: DateTimeFilter<"WsSession"> | Date | string
    createdAt?: DateTimeFilter<"WsSession"> | Date | string
  }

  export type WsSessionOrderByWithRelationInput = {
    token?: SortOrder
    userId?: SortOrder
    expiresAt?: SortOrder
    createdAt?: SortOrder
  }

  export type WsSessionWhereUniqueInput = Prisma.AtLeast<{
    token?: string
    AND?: WsSessionWhereInput | WsSessionWhereInput[]
    OR?: WsSessionWhereInput[]
    NOT?: WsSessionWhereInput | WsSessionWhereInput[]
    userId?: StringFilter<"WsSession"> | string
    expiresAt?: DateTimeFilter<"WsSession"> | Date | string
    createdAt?: DateTimeFilter<"WsSession"> | Date | string
  }, "token">

  export type WsSessionOrderByWithAggregationInput = {
    token?: SortOrder
    userId?: SortOrder
    expiresAt?: SortOrder
    createdAt?: SortOrder
    _count?: WsSessionCountOrderByAggregateInput
    _max?: WsSessionMaxOrderByAggregateInput
    _min?: WsSessionMinOrderByAggregateInput
  }

  export type WsSessionScalarWhereWithAggregatesInput = {
    AND?: WsSessionScalarWhereWithAggregatesInput | WsSessionScalarWhereWithAggregatesInput[]
    OR?: WsSessionScalarWhereWithAggregatesInput[]
    NOT?: WsSessionScalarWhereWithAggregatesInput | WsSessionScalarWhereWithAggregatesInput[]
    token?: StringWithAggregatesFilter<"WsSession"> | string
    userId?: StringWithAggregatesFilter<"WsSession"> | string
    expiresAt?: DateTimeWithAggregatesFilter<"WsSession"> | Date | string
    createdAt?: DateTimeWithAggregatesFilter<"WsSession"> | Date | string
  }

  export type WsGhostWhereInput = {
    AND?: WsGhostWhereInput | WsGhostWhereInput[]
    OR?: WsGhostWhereInput[]
    NOT?: WsGhostWhereInput | WsGhostWhereInput[]
    id?: StringFilter<"WsGhost"> | string
    userId?: StringFilter<"WsGhost"> | string
    userNick?: StringFilter<"WsGhost"> | string
    cohort?: StringFilter<"WsGhost"> | string
    mmr?: IntFilter<"WsGhost"> | number
    snapshot?: StringFilter<"WsGhost"> | string
    targeting?: StringFilter<"WsGhost"> | string
    combatMode?: StringFilter<"WsGhost"> | string
    rulesVersion?: StringFilter<"WsGhost"> | string
    wins?: IntFilter<"WsGhost"> | number
    losses?: IntFilter<"WsGhost"> | number
    createdAt?: DateTimeFilter<"WsGhost"> | Date | string
  }

  export type WsGhostOrderByWithRelationInput = {
    id?: SortOrder
    userId?: SortOrder
    userNick?: SortOrder
    cohort?: SortOrder
    mmr?: SortOrder
    snapshot?: SortOrder
    targeting?: SortOrder
    combatMode?: SortOrder
    rulesVersion?: SortOrder
    wins?: SortOrder
    losses?: SortOrder
    createdAt?: SortOrder
  }

  export type WsGhostWhereUniqueInput = Prisma.AtLeast<{
    id?: string
    AND?: WsGhostWhereInput | WsGhostWhereInput[]
    OR?: WsGhostWhereInput[]
    NOT?: WsGhostWhereInput | WsGhostWhereInput[]
    userId?: StringFilter<"WsGhost"> | string
    userNick?: StringFilter<"WsGhost"> | string
    cohort?: StringFilter<"WsGhost"> | string
    mmr?: IntFilter<"WsGhost"> | number
    snapshot?: StringFilter<"WsGhost"> | string
    targeting?: StringFilter<"WsGhost"> | string
    combatMode?: StringFilter<"WsGhost"> | string
    rulesVersion?: StringFilter<"WsGhost"> | string
    wins?: IntFilter<"WsGhost"> | number
    losses?: IntFilter<"WsGhost"> | number
    createdAt?: DateTimeFilter<"WsGhost"> | Date | string
  }, "id">

  export type WsGhostOrderByWithAggregationInput = {
    id?: SortOrder
    userId?: SortOrder
    userNick?: SortOrder
    cohort?: SortOrder
    mmr?: SortOrder
    snapshot?: SortOrder
    targeting?: SortOrder
    combatMode?: SortOrder
    rulesVersion?: SortOrder
    wins?: SortOrder
    losses?: SortOrder
    createdAt?: SortOrder
    _count?: WsGhostCountOrderByAggregateInput
    _avg?: WsGhostAvgOrderByAggregateInput
    _max?: WsGhostMaxOrderByAggregateInput
    _min?: WsGhostMinOrderByAggregateInput
    _sum?: WsGhostSumOrderByAggregateInput
  }

  export type WsGhostScalarWhereWithAggregatesInput = {
    AND?: WsGhostScalarWhereWithAggregatesInput | WsGhostScalarWhereWithAggregatesInput[]
    OR?: WsGhostScalarWhereWithAggregatesInput[]
    NOT?: WsGhostScalarWhereWithAggregatesInput | WsGhostScalarWhereWithAggregatesInput[]
    id?: StringWithAggregatesFilter<"WsGhost"> | string
    userId?: StringWithAggregatesFilter<"WsGhost"> | string
    userNick?: StringWithAggregatesFilter<"WsGhost"> | string
    cohort?: StringWithAggregatesFilter<"WsGhost"> | string
    mmr?: IntWithAggregatesFilter<"WsGhost"> | number
    snapshot?: StringWithAggregatesFilter<"WsGhost"> | string
    targeting?: StringWithAggregatesFilter<"WsGhost"> | string
    combatMode?: StringWithAggregatesFilter<"WsGhost"> | string
    rulesVersion?: StringWithAggregatesFilter<"WsGhost"> | string
    wins?: IntWithAggregatesFilter<"WsGhost"> | number
    losses?: IntWithAggregatesFilter<"WsGhost"> | number
    createdAt?: DateTimeWithAggregatesFilter<"WsGhost"> | Date | string
  }

  export type WsLadderWhereInput = {
    AND?: WsLadderWhereInput | WsLadderWhereInput[]
    OR?: WsLadderWhereInput[]
    NOT?: WsLadderWhereInput | WsLadderWhereInput[]
    userId?: StringFilter<"WsLadder"> | string
    cohort?: StringFilter<"WsLadder"> | string
    nick?: StringFilter<"WsLadder"> | string
    trophies?: IntFilter<"WsLadder"> | number
    score?: IntFilter<"WsLadder"> | number
    wins?: IntFilter<"WsLadder"> | number
    hunts?: IntFilter<"WsLadder"> | number
    updatedAt?: DateTimeFilter<"WsLadder"> | Date | string
  }

  export type WsLadderOrderByWithRelationInput = {
    userId?: SortOrder
    cohort?: SortOrder
    nick?: SortOrder
    trophies?: SortOrder
    score?: SortOrder
    wins?: SortOrder
    hunts?: SortOrder
    updatedAt?: SortOrder
  }

  export type WsLadderWhereUniqueInput = Prisma.AtLeast<{
    cohort_userId?: WsLadderCohortUserIdCompoundUniqueInput
    AND?: WsLadderWhereInput | WsLadderWhereInput[]
    OR?: WsLadderWhereInput[]
    NOT?: WsLadderWhereInput | WsLadderWhereInput[]
    userId?: StringFilter<"WsLadder"> | string
    cohort?: StringFilter<"WsLadder"> | string
    nick?: StringFilter<"WsLadder"> | string
    trophies?: IntFilter<"WsLadder"> | number
    score?: IntFilter<"WsLadder"> | number
    wins?: IntFilter<"WsLadder"> | number
    hunts?: IntFilter<"WsLadder"> | number
    updatedAt?: DateTimeFilter<"WsLadder"> | Date | string
  }, "cohort_userId">

  export type WsLadderOrderByWithAggregationInput = {
    userId?: SortOrder
    cohort?: SortOrder
    nick?: SortOrder
    trophies?: SortOrder
    score?: SortOrder
    wins?: SortOrder
    hunts?: SortOrder
    updatedAt?: SortOrder
    _count?: WsLadderCountOrderByAggregateInput
    _avg?: WsLadderAvgOrderByAggregateInput
    _max?: WsLadderMaxOrderByAggregateInput
    _min?: WsLadderMinOrderByAggregateInput
    _sum?: WsLadderSumOrderByAggregateInput
  }

  export type WsLadderScalarWhereWithAggregatesInput = {
    AND?: WsLadderScalarWhereWithAggregatesInput | WsLadderScalarWhereWithAggregatesInput[]
    OR?: WsLadderScalarWhereWithAggregatesInput[]
    NOT?: WsLadderScalarWhereWithAggregatesInput | WsLadderScalarWhereWithAggregatesInput[]
    userId?: StringWithAggregatesFilter<"WsLadder"> | string
    cohort?: StringWithAggregatesFilter<"WsLadder"> | string
    nick?: StringWithAggregatesFilter<"WsLadder"> | string
    trophies?: IntWithAggregatesFilter<"WsLadder"> | number
    score?: IntWithAggregatesFilter<"WsLadder"> | number
    wins?: IntWithAggregatesFilter<"WsLadder"> | number
    hunts?: IntWithAggregatesFilter<"WsLadder"> | number
    updatedAt?: DateTimeWithAggregatesFilter<"WsLadder"> | Date | string
  }

  export type WsCohortWhereInput = {
    AND?: WsCohortWhereInput | WsCohortWhereInput[]
    OR?: WsCohortWhereInput[]
    NOT?: WsCohortWhereInput | WsCohortWhereInput[]
    id?: StringFilter<"WsCohort"> | string
    startsAt?: DateTimeFilter<"WsCohort"> | Date | string
    endsAt?: DateTimeFilter<"WsCohort"> | Date | string
  }

  export type WsCohortOrderByWithRelationInput = {
    id?: SortOrder
    startsAt?: SortOrder
    endsAt?: SortOrder
  }

  export type WsCohortWhereUniqueInput = Prisma.AtLeast<{
    id?: string
    AND?: WsCohortWhereInput | WsCohortWhereInput[]
    OR?: WsCohortWhereInput[]
    NOT?: WsCohortWhereInput | WsCohortWhereInput[]
    startsAt?: DateTimeFilter<"WsCohort"> | Date | string
    endsAt?: DateTimeFilter<"WsCohort"> | Date | string
  }, "id">

  export type WsCohortOrderByWithAggregationInput = {
    id?: SortOrder
    startsAt?: SortOrder
    endsAt?: SortOrder
    _count?: WsCohortCountOrderByAggregateInput
    _max?: WsCohortMaxOrderByAggregateInput
    _min?: WsCohortMinOrderByAggregateInput
  }

  export type WsCohortScalarWhereWithAggregatesInput = {
    AND?: WsCohortScalarWhereWithAggregatesInput | WsCohortScalarWhereWithAggregatesInput[]
    OR?: WsCohortScalarWhereWithAggregatesInput[]
    NOT?: WsCohortScalarWhereWithAggregatesInput | WsCohortScalarWhereWithAggregatesInput[]
    id?: StringWithAggregatesFilter<"WsCohort"> | string
    startsAt?: DateTimeWithAggregatesFilter<"WsCohort"> | Date | string
    endsAt?: DateTimeWithAggregatesFilter<"WsCohort"> | Date | string
  }

  export type WsDailyWhereInput = {
    AND?: WsDailyWhereInput | WsDailyWhereInput[]
    OR?: WsDailyWhereInput[]
    NOT?: WsDailyWhereInput | WsDailyWhereInput[]
    day?: StringFilter<"WsDaily"> | string
    userId?: StringFilter<"WsDaily"> | string
    nick?: StringFilter<"WsDaily"> | string
    score?: IntFilter<"WsDaily"> | number
    trophies?: IntFilter<"WsDaily"> | number
    hunts?: IntFilter<"WsDaily"> | number
    seed?: StringFilter<"WsDaily"> | string
    heroId?: StringFilter<"WsDaily"> | string
    updatedAt?: DateTimeFilter<"WsDaily"> | Date | string
  }

  export type WsDailyOrderByWithRelationInput = {
    day?: SortOrder
    userId?: SortOrder
    nick?: SortOrder
    score?: SortOrder
    trophies?: SortOrder
    hunts?: SortOrder
    seed?: SortOrder
    heroId?: SortOrder
    updatedAt?: SortOrder
  }

  export type WsDailyWhereUniqueInput = Prisma.AtLeast<{
    day_userId?: WsDailyDayUserIdCompoundUniqueInput
    AND?: WsDailyWhereInput | WsDailyWhereInput[]
    OR?: WsDailyWhereInput[]
    NOT?: WsDailyWhereInput | WsDailyWhereInput[]
    day?: StringFilter<"WsDaily"> | string
    userId?: StringFilter<"WsDaily"> | string
    nick?: StringFilter<"WsDaily"> | string
    score?: IntFilter<"WsDaily"> | number
    trophies?: IntFilter<"WsDaily"> | number
    hunts?: IntFilter<"WsDaily"> | number
    seed?: StringFilter<"WsDaily"> | string
    heroId?: StringFilter<"WsDaily"> | string
    updatedAt?: DateTimeFilter<"WsDaily"> | Date | string
  }, "day_userId">

  export type WsDailyOrderByWithAggregationInput = {
    day?: SortOrder
    userId?: SortOrder
    nick?: SortOrder
    score?: SortOrder
    trophies?: SortOrder
    hunts?: SortOrder
    seed?: SortOrder
    heroId?: SortOrder
    updatedAt?: SortOrder
    _count?: WsDailyCountOrderByAggregateInput
    _avg?: WsDailyAvgOrderByAggregateInput
    _max?: WsDailyMaxOrderByAggregateInput
    _min?: WsDailyMinOrderByAggregateInput
    _sum?: WsDailySumOrderByAggregateInput
  }

  export type WsDailyScalarWhereWithAggregatesInput = {
    AND?: WsDailyScalarWhereWithAggregatesInput | WsDailyScalarWhereWithAggregatesInput[]
    OR?: WsDailyScalarWhereWithAggregatesInput[]
    NOT?: WsDailyScalarWhereWithAggregatesInput | WsDailyScalarWhereWithAggregatesInput[]
    day?: StringWithAggregatesFilter<"WsDaily"> | string
    userId?: StringWithAggregatesFilter<"WsDaily"> | string
    nick?: StringWithAggregatesFilter<"WsDaily"> | string
    score?: IntWithAggregatesFilter<"WsDaily"> | number
    trophies?: IntWithAggregatesFilter<"WsDaily"> | number
    hunts?: IntWithAggregatesFilter<"WsDaily"> | number
    seed?: StringWithAggregatesFilter<"WsDaily"> | string
    heroId?: StringWithAggregatesFilter<"WsDaily"> | string
    updatedAt?: DateTimeWithAggregatesFilter<"WsDaily"> | Date | string
  }

  export type WsFriendDuelWhereInput = {
    AND?: WsFriendDuelWhereInput | WsFriendDuelWhereInput[]
    OR?: WsFriendDuelWhereInput[]
    NOT?: WsFriendDuelWhereInput | WsFriendDuelWhereInput[]
    code?: StringFilter<"WsFriendDuel"> | string
    hostGhost?: StringNullableFilter<"WsFriendDuel"> | string | null
    hostNick?: StringNullableFilter<"WsFriendDuel"> | string | null
    guestGhost?: StringNullableFilter<"WsFriendDuel"> | string | null
    guestNick?: StringNullableFilter<"WsFriendDuel"> | string | null
    status?: StringFilter<"WsFriendDuel"> | string
    combatSeed?: StringNullableFilter<"WsFriendDuel"> | string | null
    createdAt?: DateTimeFilter<"WsFriendDuel"> | Date | string
    updatedAt?: DateTimeFilter<"WsFriendDuel"> | Date | string
  }

  export type WsFriendDuelOrderByWithRelationInput = {
    code?: SortOrder
    hostGhost?: SortOrderInput | SortOrder
    hostNick?: SortOrderInput | SortOrder
    guestGhost?: SortOrderInput | SortOrder
    guestNick?: SortOrderInput | SortOrder
    status?: SortOrder
    combatSeed?: SortOrderInput | SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
  }

  export type WsFriendDuelWhereUniqueInput = Prisma.AtLeast<{
    code?: string
    AND?: WsFriendDuelWhereInput | WsFriendDuelWhereInput[]
    OR?: WsFriendDuelWhereInput[]
    NOT?: WsFriendDuelWhereInput | WsFriendDuelWhereInput[]
    hostGhost?: StringNullableFilter<"WsFriendDuel"> | string | null
    hostNick?: StringNullableFilter<"WsFriendDuel"> | string | null
    guestGhost?: StringNullableFilter<"WsFriendDuel"> | string | null
    guestNick?: StringNullableFilter<"WsFriendDuel"> | string | null
    status?: StringFilter<"WsFriendDuel"> | string
    combatSeed?: StringNullableFilter<"WsFriendDuel"> | string | null
    createdAt?: DateTimeFilter<"WsFriendDuel"> | Date | string
    updatedAt?: DateTimeFilter<"WsFriendDuel"> | Date | string
  }, "code">

  export type WsFriendDuelOrderByWithAggregationInput = {
    code?: SortOrder
    hostGhost?: SortOrderInput | SortOrder
    hostNick?: SortOrderInput | SortOrder
    guestGhost?: SortOrderInput | SortOrder
    guestNick?: SortOrderInput | SortOrder
    status?: SortOrder
    combatSeed?: SortOrderInput | SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
    _count?: WsFriendDuelCountOrderByAggregateInput
    _max?: WsFriendDuelMaxOrderByAggregateInput
    _min?: WsFriendDuelMinOrderByAggregateInput
  }

  export type WsFriendDuelScalarWhereWithAggregatesInput = {
    AND?: WsFriendDuelScalarWhereWithAggregatesInput | WsFriendDuelScalarWhereWithAggregatesInput[]
    OR?: WsFriendDuelScalarWhereWithAggregatesInput[]
    NOT?: WsFriendDuelScalarWhereWithAggregatesInput | WsFriendDuelScalarWhereWithAggregatesInput[]
    code?: StringWithAggregatesFilter<"WsFriendDuel"> | string
    hostGhost?: StringNullableWithAggregatesFilter<"WsFriendDuel"> | string | null
    hostNick?: StringNullableWithAggregatesFilter<"WsFriendDuel"> | string | null
    guestGhost?: StringNullableWithAggregatesFilter<"WsFriendDuel"> | string | null
    guestNick?: StringNullableWithAggregatesFilter<"WsFriendDuel"> | string | null
    status?: StringWithAggregatesFilter<"WsFriendDuel"> | string
    combatSeed?: StringNullableWithAggregatesFilter<"WsFriendDuel"> | string | null
    createdAt?: DateTimeWithAggregatesFilter<"WsFriendDuel"> | Date | string
    updatedAt?: DateTimeWithAggregatesFilter<"WsFriendDuel"> | Date | string
  }

  export type WsCosmeticWhereInput = {
    AND?: WsCosmeticWhereInput | WsCosmeticWhereInput[]
    OR?: WsCosmeticWhereInput[]
    NOT?: WsCosmeticWhereInput | WsCosmeticWhereInput[]
    userId?: StringFilter<"WsCosmetic"> | string
    item?: StringFilter<"WsCosmetic"> | string
    source?: StringFilter<"WsCosmetic"> | string
  }

  export type WsCosmeticOrderByWithRelationInput = {
    userId?: SortOrder
    item?: SortOrder
    source?: SortOrder
  }

  export type WsCosmeticWhereUniqueInput = Prisma.AtLeast<{
    userId_item?: WsCosmeticUserIdItemCompoundUniqueInput
    AND?: WsCosmeticWhereInput | WsCosmeticWhereInput[]
    OR?: WsCosmeticWhereInput[]
    NOT?: WsCosmeticWhereInput | WsCosmeticWhereInput[]
    userId?: StringFilter<"WsCosmetic"> | string
    item?: StringFilter<"WsCosmetic"> | string
    source?: StringFilter<"WsCosmetic"> | string
  }, "userId_item">

  export type WsCosmeticOrderByWithAggregationInput = {
    userId?: SortOrder
    item?: SortOrder
    source?: SortOrder
    _count?: WsCosmeticCountOrderByAggregateInput
    _max?: WsCosmeticMaxOrderByAggregateInput
    _min?: WsCosmeticMinOrderByAggregateInput
  }

  export type WsCosmeticScalarWhereWithAggregatesInput = {
    AND?: WsCosmeticScalarWhereWithAggregatesInput | WsCosmeticScalarWhereWithAggregatesInput[]
    OR?: WsCosmeticScalarWhereWithAggregatesInput[]
    NOT?: WsCosmeticScalarWhereWithAggregatesInput | WsCosmeticScalarWhereWithAggregatesInput[]
    userId?: StringWithAggregatesFilter<"WsCosmetic"> | string
    item?: StringWithAggregatesFilter<"WsCosmetic"> | string
    source?: StringWithAggregatesFilter<"WsCosmetic"> | string
  }

  export type WsCardStatWhereInput = {
    AND?: WsCardStatWhereInput | WsCardStatWhereInput[]
    OR?: WsCardStatWhereInput[]
    NOT?: WsCardStatWhereInput | WsCardStatWhereInput[]
    cardId?: StringFilter<"WsCardStat"> | string
    week?: StringFilter<"WsCardStat"> | string
    plays?: IntFilter<"WsCardStat"> | number
    wins?: IntFilter<"WsCardStat"> | number
    weight?: FloatFilter<"WsCardStat"> | number
  }

  export type WsCardStatOrderByWithRelationInput = {
    cardId?: SortOrder
    week?: SortOrder
    plays?: SortOrder
    wins?: SortOrder
    weight?: SortOrder
  }

  export type WsCardStatWhereUniqueInput = Prisma.AtLeast<{
    cardId_week?: WsCardStatCardIdWeekCompoundUniqueInput
    AND?: WsCardStatWhereInput | WsCardStatWhereInput[]
    OR?: WsCardStatWhereInput[]
    NOT?: WsCardStatWhereInput | WsCardStatWhereInput[]
    cardId?: StringFilter<"WsCardStat"> | string
    week?: StringFilter<"WsCardStat"> | string
    plays?: IntFilter<"WsCardStat"> | number
    wins?: IntFilter<"WsCardStat"> | number
    weight?: FloatFilter<"WsCardStat"> | number
  }, "cardId_week">

  export type WsCardStatOrderByWithAggregationInput = {
    cardId?: SortOrder
    week?: SortOrder
    plays?: SortOrder
    wins?: SortOrder
    weight?: SortOrder
    _count?: WsCardStatCountOrderByAggregateInput
    _avg?: WsCardStatAvgOrderByAggregateInput
    _max?: WsCardStatMaxOrderByAggregateInput
    _min?: WsCardStatMinOrderByAggregateInput
    _sum?: WsCardStatSumOrderByAggregateInput
  }

  export type WsCardStatScalarWhereWithAggregatesInput = {
    AND?: WsCardStatScalarWhereWithAggregatesInput | WsCardStatScalarWhereWithAggregatesInput[]
    OR?: WsCardStatScalarWhereWithAggregatesInput[]
    NOT?: WsCardStatScalarWhereWithAggregatesInput | WsCardStatScalarWhereWithAggregatesInput[]
    cardId?: StringWithAggregatesFilter<"WsCardStat"> | string
    week?: StringWithAggregatesFilter<"WsCardStat"> | string
    plays?: IntWithAggregatesFilter<"WsCardStat"> | number
    wins?: IntWithAggregatesFilter<"WsCardStat"> | number
    weight?: FloatWithAggregatesFilter<"WsCardStat"> | number
  }

  export type WsUserCreateInput = {
    id?: string
    nick: string
    mmr?: number
    lang?: string
    ghostOptOut?: boolean
    rankLvl?: number
    xp?: number
    recoveryCode?: string | null
    settings?: string | null
    createdAt?: Date | string
  }

  export type WsUserUncheckedCreateInput = {
    id?: string
    nick: string
    mmr?: number
    lang?: string
    ghostOptOut?: boolean
    rankLvl?: number
    xp?: number
    recoveryCode?: string | null
    settings?: string | null
    createdAt?: Date | string
  }

  export type WsUserUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    nick?: StringFieldUpdateOperationsInput | string
    mmr?: IntFieldUpdateOperationsInput | number
    lang?: StringFieldUpdateOperationsInput | string
    ghostOptOut?: BoolFieldUpdateOperationsInput | boolean
    rankLvl?: IntFieldUpdateOperationsInput | number
    xp?: IntFieldUpdateOperationsInput | number
    recoveryCode?: NullableStringFieldUpdateOperationsInput | string | null
    settings?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type WsUserUncheckedUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    nick?: StringFieldUpdateOperationsInput | string
    mmr?: IntFieldUpdateOperationsInput | number
    lang?: StringFieldUpdateOperationsInput | string
    ghostOptOut?: BoolFieldUpdateOperationsInput | boolean
    rankLvl?: IntFieldUpdateOperationsInput | number
    xp?: IntFieldUpdateOperationsInput | number
    recoveryCode?: NullableStringFieldUpdateOperationsInput | string | null
    settings?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type WsUserCreateManyInput = {
    id?: string
    nick: string
    mmr?: number
    lang?: string
    ghostOptOut?: boolean
    rankLvl?: number
    xp?: number
    recoveryCode?: string | null
    settings?: string | null
    createdAt?: Date | string
  }

  export type WsUserUpdateManyMutationInput = {
    id?: StringFieldUpdateOperationsInput | string
    nick?: StringFieldUpdateOperationsInput | string
    mmr?: IntFieldUpdateOperationsInput | number
    lang?: StringFieldUpdateOperationsInput | string
    ghostOptOut?: BoolFieldUpdateOperationsInput | boolean
    rankLvl?: IntFieldUpdateOperationsInput | number
    xp?: IntFieldUpdateOperationsInput | number
    recoveryCode?: NullableStringFieldUpdateOperationsInput | string | null
    settings?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type WsUserUncheckedUpdateManyInput = {
    id?: StringFieldUpdateOperationsInput | string
    nick?: StringFieldUpdateOperationsInput | string
    mmr?: IntFieldUpdateOperationsInput | number
    lang?: StringFieldUpdateOperationsInput | string
    ghostOptOut?: BoolFieldUpdateOperationsInput | boolean
    rankLvl?: IntFieldUpdateOperationsInput | number
    xp?: IntFieldUpdateOperationsInput | number
    recoveryCode?: NullableStringFieldUpdateOperationsInput | string | null
    settings?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type WsSessionCreateInput = {
    token: string
    userId: string
    expiresAt: Date | string
    createdAt?: Date | string
  }

  export type WsSessionUncheckedCreateInput = {
    token: string
    userId: string
    expiresAt: Date | string
    createdAt?: Date | string
  }

  export type WsSessionUpdateInput = {
    token?: StringFieldUpdateOperationsInput | string
    userId?: StringFieldUpdateOperationsInput | string
    expiresAt?: DateTimeFieldUpdateOperationsInput | Date | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type WsSessionUncheckedUpdateInput = {
    token?: StringFieldUpdateOperationsInput | string
    userId?: StringFieldUpdateOperationsInput | string
    expiresAt?: DateTimeFieldUpdateOperationsInput | Date | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type WsSessionCreateManyInput = {
    token: string
    userId: string
    expiresAt: Date | string
    createdAt?: Date | string
  }

  export type WsSessionUpdateManyMutationInput = {
    token?: StringFieldUpdateOperationsInput | string
    userId?: StringFieldUpdateOperationsInput | string
    expiresAt?: DateTimeFieldUpdateOperationsInput | Date | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type WsSessionUncheckedUpdateManyInput = {
    token?: StringFieldUpdateOperationsInput | string
    userId?: StringFieldUpdateOperationsInput | string
    expiresAt?: DateTimeFieldUpdateOperationsInput | Date | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type WsGhostCreateInput = {
    id?: string
    userId: string
    userNick: string
    cohort: string
    mmr: number
    snapshot: string
    targeting: string
    combatMode: string
    rulesVersion: string
    wins?: number
    losses?: number
    createdAt?: Date | string
  }

  export type WsGhostUncheckedCreateInput = {
    id?: string
    userId: string
    userNick: string
    cohort: string
    mmr: number
    snapshot: string
    targeting: string
    combatMode: string
    rulesVersion: string
    wins?: number
    losses?: number
    createdAt?: Date | string
  }

  export type WsGhostUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    userId?: StringFieldUpdateOperationsInput | string
    userNick?: StringFieldUpdateOperationsInput | string
    cohort?: StringFieldUpdateOperationsInput | string
    mmr?: IntFieldUpdateOperationsInput | number
    snapshot?: StringFieldUpdateOperationsInput | string
    targeting?: StringFieldUpdateOperationsInput | string
    combatMode?: StringFieldUpdateOperationsInput | string
    rulesVersion?: StringFieldUpdateOperationsInput | string
    wins?: IntFieldUpdateOperationsInput | number
    losses?: IntFieldUpdateOperationsInput | number
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type WsGhostUncheckedUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    userId?: StringFieldUpdateOperationsInput | string
    userNick?: StringFieldUpdateOperationsInput | string
    cohort?: StringFieldUpdateOperationsInput | string
    mmr?: IntFieldUpdateOperationsInput | number
    snapshot?: StringFieldUpdateOperationsInput | string
    targeting?: StringFieldUpdateOperationsInput | string
    combatMode?: StringFieldUpdateOperationsInput | string
    rulesVersion?: StringFieldUpdateOperationsInput | string
    wins?: IntFieldUpdateOperationsInput | number
    losses?: IntFieldUpdateOperationsInput | number
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type WsGhostCreateManyInput = {
    id?: string
    userId: string
    userNick: string
    cohort: string
    mmr: number
    snapshot: string
    targeting: string
    combatMode: string
    rulesVersion: string
    wins?: number
    losses?: number
    createdAt?: Date | string
  }

  export type WsGhostUpdateManyMutationInput = {
    id?: StringFieldUpdateOperationsInput | string
    userId?: StringFieldUpdateOperationsInput | string
    userNick?: StringFieldUpdateOperationsInput | string
    cohort?: StringFieldUpdateOperationsInput | string
    mmr?: IntFieldUpdateOperationsInput | number
    snapshot?: StringFieldUpdateOperationsInput | string
    targeting?: StringFieldUpdateOperationsInput | string
    combatMode?: StringFieldUpdateOperationsInput | string
    rulesVersion?: StringFieldUpdateOperationsInput | string
    wins?: IntFieldUpdateOperationsInput | number
    losses?: IntFieldUpdateOperationsInput | number
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type WsGhostUncheckedUpdateManyInput = {
    id?: StringFieldUpdateOperationsInput | string
    userId?: StringFieldUpdateOperationsInput | string
    userNick?: StringFieldUpdateOperationsInput | string
    cohort?: StringFieldUpdateOperationsInput | string
    mmr?: IntFieldUpdateOperationsInput | number
    snapshot?: StringFieldUpdateOperationsInput | string
    targeting?: StringFieldUpdateOperationsInput | string
    combatMode?: StringFieldUpdateOperationsInput | string
    rulesVersion?: StringFieldUpdateOperationsInput | string
    wins?: IntFieldUpdateOperationsInput | number
    losses?: IntFieldUpdateOperationsInput | number
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type WsLadderCreateInput = {
    userId: string
    cohort: string
    nick: string
    trophies?: number
    score?: number
    wins?: number
    hunts?: number
    updatedAt?: Date | string
  }

  export type WsLadderUncheckedCreateInput = {
    userId: string
    cohort: string
    nick: string
    trophies?: number
    score?: number
    wins?: number
    hunts?: number
    updatedAt?: Date | string
  }

  export type WsLadderUpdateInput = {
    userId?: StringFieldUpdateOperationsInput | string
    cohort?: StringFieldUpdateOperationsInput | string
    nick?: StringFieldUpdateOperationsInput | string
    trophies?: IntFieldUpdateOperationsInput | number
    score?: IntFieldUpdateOperationsInput | number
    wins?: IntFieldUpdateOperationsInput | number
    hunts?: IntFieldUpdateOperationsInput | number
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type WsLadderUncheckedUpdateInput = {
    userId?: StringFieldUpdateOperationsInput | string
    cohort?: StringFieldUpdateOperationsInput | string
    nick?: StringFieldUpdateOperationsInput | string
    trophies?: IntFieldUpdateOperationsInput | number
    score?: IntFieldUpdateOperationsInput | number
    wins?: IntFieldUpdateOperationsInput | number
    hunts?: IntFieldUpdateOperationsInput | number
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type WsLadderCreateManyInput = {
    userId: string
    cohort: string
    nick: string
    trophies?: number
    score?: number
    wins?: number
    hunts?: number
    updatedAt?: Date | string
  }

  export type WsLadderUpdateManyMutationInput = {
    userId?: StringFieldUpdateOperationsInput | string
    cohort?: StringFieldUpdateOperationsInput | string
    nick?: StringFieldUpdateOperationsInput | string
    trophies?: IntFieldUpdateOperationsInput | number
    score?: IntFieldUpdateOperationsInput | number
    wins?: IntFieldUpdateOperationsInput | number
    hunts?: IntFieldUpdateOperationsInput | number
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type WsLadderUncheckedUpdateManyInput = {
    userId?: StringFieldUpdateOperationsInput | string
    cohort?: StringFieldUpdateOperationsInput | string
    nick?: StringFieldUpdateOperationsInput | string
    trophies?: IntFieldUpdateOperationsInput | number
    score?: IntFieldUpdateOperationsInput | number
    wins?: IntFieldUpdateOperationsInput | number
    hunts?: IntFieldUpdateOperationsInput | number
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type WsCohortCreateInput = {
    id: string
    startsAt: Date | string
    endsAt: Date | string
  }

  export type WsCohortUncheckedCreateInput = {
    id: string
    startsAt: Date | string
    endsAt: Date | string
  }

  export type WsCohortUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    startsAt?: DateTimeFieldUpdateOperationsInput | Date | string
    endsAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type WsCohortUncheckedUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    startsAt?: DateTimeFieldUpdateOperationsInput | Date | string
    endsAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type WsCohortCreateManyInput = {
    id: string
    startsAt: Date | string
    endsAt: Date | string
  }

  export type WsCohortUpdateManyMutationInput = {
    id?: StringFieldUpdateOperationsInput | string
    startsAt?: DateTimeFieldUpdateOperationsInput | Date | string
    endsAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type WsCohortUncheckedUpdateManyInput = {
    id?: StringFieldUpdateOperationsInput | string
    startsAt?: DateTimeFieldUpdateOperationsInput | Date | string
    endsAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type WsDailyCreateInput = {
    day: string
    userId: string
    nick: string
    score: number
    trophies: number
    hunts: number
    seed: string
    heroId: string
    updatedAt?: Date | string
  }

  export type WsDailyUncheckedCreateInput = {
    day: string
    userId: string
    nick: string
    score: number
    trophies: number
    hunts: number
    seed: string
    heroId: string
    updatedAt?: Date | string
  }

  export type WsDailyUpdateInput = {
    day?: StringFieldUpdateOperationsInput | string
    userId?: StringFieldUpdateOperationsInput | string
    nick?: StringFieldUpdateOperationsInput | string
    score?: IntFieldUpdateOperationsInput | number
    trophies?: IntFieldUpdateOperationsInput | number
    hunts?: IntFieldUpdateOperationsInput | number
    seed?: StringFieldUpdateOperationsInput | string
    heroId?: StringFieldUpdateOperationsInput | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type WsDailyUncheckedUpdateInput = {
    day?: StringFieldUpdateOperationsInput | string
    userId?: StringFieldUpdateOperationsInput | string
    nick?: StringFieldUpdateOperationsInput | string
    score?: IntFieldUpdateOperationsInput | number
    trophies?: IntFieldUpdateOperationsInput | number
    hunts?: IntFieldUpdateOperationsInput | number
    seed?: StringFieldUpdateOperationsInput | string
    heroId?: StringFieldUpdateOperationsInput | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type WsDailyCreateManyInput = {
    day: string
    userId: string
    nick: string
    score: number
    trophies: number
    hunts: number
    seed: string
    heroId: string
    updatedAt?: Date | string
  }

  export type WsDailyUpdateManyMutationInput = {
    day?: StringFieldUpdateOperationsInput | string
    userId?: StringFieldUpdateOperationsInput | string
    nick?: StringFieldUpdateOperationsInput | string
    score?: IntFieldUpdateOperationsInput | number
    trophies?: IntFieldUpdateOperationsInput | number
    hunts?: IntFieldUpdateOperationsInput | number
    seed?: StringFieldUpdateOperationsInput | string
    heroId?: StringFieldUpdateOperationsInput | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type WsDailyUncheckedUpdateManyInput = {
    day?: StringFieldUpdateOperationsInput | string
    userId?: StringFieldUpdateOperationsInput | string
    nick?: StringFieldUpdateOperationsInput | string
    score?: IntFieldUpdateOperationsInput | number
    trophies?: IntFieldUpdateOperationsInput | number
    hunts?: IntFieldUpdateOperationsInput | number
    seed?: StringFieldUpdateOperationsInput | string
    heroId?: StringFieldUpdateOperationsInput | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type WsFriendDuelCreateInput = {
    code: string
    hostGhost?: string | null
    hostNick?: string | null
    guestGhost?: string | null
    guestNick?: string | null
    status: string
    combatSeed?: string | null
    createdAt?: Date | string
    updatedAt?: Date | string
  }

  export type WsFriendDuelUncheckedCreateInput = {
    code: string
    hostGhost?: string | null
    hostNick?: string | null
    guestGhost?: string | null
    guestNick?: string | null
    status: string
    combatSeed?: string | null
    createdAt?: Date | string
    updatedAt?: Date | string
  }

  export type WsFriendDuelUpdateInput = {
    code?: StringFieldUpdateOperationsInput | string
    hostGhost?: NullableStringFieldUpdateOperationsInput | string | null
    hostNick?: NullableStringFieldUpdateOperationsInput | string | null
    guestGhost?: NullableStringFieldUpdateOperationsInput | string | null
    guestNick?: NullableStringFieldUpdateOperationsInput | string | null
    status?: StringFieldUpdateOperationsInput | string
    combatSeed?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type WsFriendDuelUncheckedUpdateInput = {
    code?: StringFieldUpdateOperationsInput | string
    hostGhost?: NullableStringFieldUpdateOperationsInput | string | null
    hostNick?: NullableStringFieldUpdateOperationsInput | string | null
    guestGhost?: NullableStringFieldUpdateOperationsInput | string | null
    guestNick?: NullableStringFieldUpdateOperationsInput | string | null
    status?: StringFieldUpdateOperationsInput | string
    combatSeed?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type WsFriendDuelCreateManyInput = {
    code: string
    hostGhost?: string | null
    hostNick?: string | null
    guestGhost?: string | null
    guestNick?: string | null
    status: string
    combatSeed?: string | null
    createdAt?: Date | string
    updatedAt?: Date | string
  }

  export type WsFriendDuelUpdateManyMutationInput = {
    code?: StringFieldUpdateOperationsInput | string
    hostGhost?: NullableStringFieldUpdateOperationsInput | string | null
    hostNick?: NullableStringFieldUpdateOperationsInput | string | null
    guestGhost?: NullableStringFieldUpdateOperationsInput | string | null
    guestNick?: NullableStringFieldUpdateOperationsInput | string | null
    status?: StringFieldUpdateOperationsInput | string
    combatSeed?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type WsFriendDuelUncheckedUpdateManyInput = {
    code?: StringFieldUpdateOperationsInput | string
    hostGhost?: NullableStringFieldUpdateOperationsInput | string | null
    hostNick?: NullableStringFieldUpdateOperationsInput | string | null
    guestGhost?: NullableStringFieldUpdateOperationsInput | string | null
    guestNick?: NullableStringFieldUpdateOperationsInput | string | null
    status?: StringFieldUpdateOperationsInput | string
    combatSeed?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type WsCosmeticCreateInput = {
    userId: string
    item: string
    source: string
  }

  export type WsCosmeticUncheckedCreateInput = {
    userId: string
    item: string
    source: string
  }

  export type WsCosmeticUpdateInput = {
    userId?: StringFieldUpdateOperationsInput | string
    item?: StringFieldUpdateOperationsInput | string
    source?: StringFieldUpdateOperationsInput | string
  }

  export type WsCosmeticUncheckedUpdateInput = {
    userId?: StringFieldUpdateOperationsInput | string
    item?: StringFieldUpdateOperationsInput | string
    source?: StringFieldUpdateOperationsInput | string
  }

  export type WsCosmeticCreateManyInput = {
    userId: string
    item: string
    source: string
  }

  export type WsCosmeticUpdateManyMutationInput = {
    userId?: StringFieldUpdateOperationsInput | string
    item?: StringFieldUpdateOperationsInput | string
    source?: StringFieldUpdateOperationsInput | string
  }

  export type WsCosmeticUncheckedUpdateManyInput = {
    userId?: StringFieldUpdateOperationsInput | string
    item?: StringFieldUpdateOperationsInput | string
    source?: StringFieldUpdateOperationsInput | string
  }

  export type WsCardStatCreateInput = {
    cardId: string
    week: string
    plays?: number
    wins?: number
    weight?: number
  }

  export type WsCardStatUncheckedCreateInput = {
    cardId: string
    week: string
    plays?: number
    wins?: number
    weight?: number
  }

  export type WsCardStatUpdateInput = {
    cardId?: StringFieldUpdateOperationsInput | string
    week?: StringFieldUpdateOperationsInput | string
    plays?: IntFieldUpdateOperationsInput | number
    wins?: IntFieldUpdateOperationsInput | number
    weight?: FloatFieldUpdateOperationsInput | number
  }

  export type WsCardStatUncheckedUpdateInput = {
    cardId?: StringFieldUpdateOperationsInput | string
    week?: StringFieldUpdateOperationsInput | string
    plays?: IntFieldUpdateOperationsInput | number
    wins?: IntFieldUpdateOperationsInput | number
    weight?: FloatFieldUpdateOperationsInput | number
  }

  export type WsCardStatCreateManyInput = {
    cardId: string
    week: string
    plays?: number
    wins?: number
    weight?: number
  }

  export type WsCardStatUpdateManyMutationInput = {
    cardId?: StringFieldUpdateOperationsInput | string
    week?: StringFieldUpdateOperationsInput | string
    plays?: IntFieldUpdateOperationsInput | number
    wins?: IntFieldUpdateOperationsInput | number
    weight?: FloatFieldUpdateOperationsInput | number
  }

  export type WsCardStatUncheckedUpdateManyInput = {
    cardId?: StringFieldUpdateOperationsInput | string
    week?: StringFieldUpdateOperationsInput | string
    plays?: IntFieldUpdateOperationsInput | number
    wins?: IntFieldUpdateOperationsInput | number
    weight?: FloatFieldUpdateOperationsInput | number
  }

  export type StringFilter<$PrismaModel = never> = {
    equals?: string | StringFieldRefInput<$PrismaModel>
    in?: string[]
    notIn?: string[]
    lt?: string | StringFieldRefInput<$PrismaModel>
    lte?: string | StringFieldRefInput<$PrismaModel>
    gt?: string | StringFieldRefInput<$PrismaModel>
    gte?: string | StringFieldRefInput<$PrismaModel>
    contains?: string | StringFieldRefInput<$PrismaModel>
    startsWith?: string | StringFieldRefInput<$PrismaModel>
    endsWith?: string | StringFieldRefInput<$PrismaModel>
    not?: NestedStringFilter<$PrismaModel> | string
  }

  export type IntFilter<$PrismaModel = never> = {
    equals?: number | IntFieldRefInput<$PrismaModel>
    in?: number[]
    notIn?: number[]
    lt?: number | IntFieldRefInput<$PrismaModel>
    lte?: number | IntFieldRefInput<$PrismaModel>
    gt?: number | IntFieldRefInput<$PrismaModel>
    gte?: number | IntFieldRefInput<$PrismaModel>
    not?: NestedIntFilter<$PrismaModel> | number
  }

  export type BoolFilter<$PrismaModel = never> = {
    equals?: boolean | BooleanFieldRefInput<$PrismaModel>
    not?: NestedBoolFilter<$PrismaModel> | boolean
  }

  export type StringNullableFilter<$PrismaModel = never> = {
    equals?: string | StringFieldRefInput<$PrismaModel> | null
    in?: string[] | null
    notIn?: string[] | null
    lt?: string | StringFieldRefInput<$PrismaModel>
    lte?: string | StringFieldRefInput<$PrismaModel>
    gt?: string | StringFieldRefInput<$PrismaModel>
    gte?: string | StringFieldRefInput<$PrismaModel>
    contains?: string | StringFieldRefInput<$PrismaModel>
    startsWith?: string | StringFieldRefInput<$PrismaModel>
    endsWith?: string | StringFieldRefInput<$PrismaModel>
    not?: NestedStringNullableFilter<$PrismaModel> | string | null
  }

  export type DateTimeFilter<$PrismaModel = never> = {
    equals?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    in?: Date[] | string[]
    notIn?: Date[] | string[]
    lt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    lte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    not?: NestedDateTimeFilter<$PrismaModel> | Date | string
  }

  export type SortOrderInput = {
    sort: SortOrder
    nulls?: NullsOrder
  }

  export type WsUserCountOrderByAggregateInput = {
    id?: SortOrder
    nick?: SortOrder
    mmr?: SortOrder
    lang?: SortOrder
    ghostOptOut?: SortOrder
    rankLvl?: SortOrder
    xp?: SortOrder
    recoveryCode?: SortOrder
    settings?: SortOrder
    createdAt?: SortOrder
  }

  export type WsUserAvgOrderByAggregateInput = {
    mmr?: SortOrder
    rankLvl?: SortOrder
    xp?: SortOrder
  }

  export type WsUserMaxOrderByAggregateInput = {
    id?: SortOrder
    nick?: SortOrder
    mmr?: SortOrder
    lang?: SortOrder
    ghostOptOut?: SortOrder
    rankLvl?: SortOrder
    xp?: SortOrder
    recoveryCode?: SortOrder
    settings?: SortOrder
    createdAt?: SortOrder
  }

  export type WsUserMinOrderByAggregateInput = {
    id?: SortOrder
    nick?: SortOrder
    mmr?: SortOrder
    lang?: SortOrder
    ghostOptOut?: SortOrder
    rankLvl?: SortOrder
    xp?: SortOrder
    recoveryCode?: SortOrder
    settings?: SortOrder
    createdAt?: SortOrder
  }

  export type WsUserSumOrderByAggregateInput = {
    mmr?: SortOrder
    rankLvl?: SortOrder
    xp?: SortOrder
  }

  export type StringWithAggregatesFilter<$PrismaModel = never> = {
    equals?: string | StringFieldRefInput<$PrismaModel>
    in?: string[]
    notIn?: string[]
    lt?: string | StringFieldRefInput<$PrismaModel>
    lte?: string | StringFieldRefInput<$PrismaModel>
    gt?: string | StringFieldRefInput<$PrismaModel>
    gte?: string | StringFieldRefInput<$PrismaModel>
    contains?: string | StringFieldRefInput<$PrismaModel>
    startsWith?: string | StringFieldRefInput<$PrismaModel>
    endsWith?: string | StringFieldRefInput<$PrismaModel>
    not?: NestedStringWithAggregatesFilter<$PrismaModel> | string
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedStringFilter<$PrismaModel>
    _max?: NestedStringFilter<$PrismaModel>
  }

  export type IntWithAggregatesFilter<$PrismaModel = never> = {
    equals?: number | IntFieldRefInput<$PrismaModel>
    in?: number[]
    notIn?: number[]
    lt?: number | IntFieldRefInput<$PrismaModel>
    lte?: number | IntFieldRefInput<$PrismaModel>
    gt?: number | IntFieldRefInput<$PrismaModel>
    gte?: number | IntFieldRefInput<$PrismaModel>
    not?: NestedIntWithAggregatesFilter<$PrismaModel> | number
    _count?: NestedIntFilter<$PrismaModel>
    _avg?: NestedFloatFilter<$PrismaModel>
    _sum?: NestedIntFilter<$PrismaModel>
    _min?: NestedIntFilter<$PrismaModel>
    _max?: NestedIntFilter<$PrismaModel>
  }

  export type BoolWithAggregatesFilter<$PrismaModel = never> = {
    equals?: boolean | BooleanFieldRefInput<$PrismaModel>
    not?: NestedBoolWithAggregatesFilter<$PrismaModel> | boolean
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedBoolFilter<$PrismaModel>
    _max?: NestedBoolFilter<$PrismaModel>
  }

  export type StringNullableWithAggregatesFilter<$PrismaModel = never> = {
    equals?: string | StringFieldRefInput<$PrismaModel> | null
    in?: string[] | null
    notIn?: string[] | null
    lt?: string | StringFieldRefInput<$PrismaModel>
    lte?: string | StringFieldRefInput<$PrismaModel>
    gt?: string | StringFieldRefInput<$PrismaModel>
    gte?: string | StringFieldRefInput<$PrismaModel>
    contains?: string | StringFieldRefInput<$PrismaModel>
    startsWith?: string | StringFieldRefInput<$PrismaModel>
    endsWith?: string | StringFieldRefInput<$PrismaModel>
    not?: NestedStringNullableWithAggregatesFilter<$PrismaModel> | string | null
    _count?: NestedIntNullableFilter<$PrismaModel>
    _min?: NestedStringNullableFilter<$PrismaModel>
    _max?: NestedStringNullableFilter<$PrismaModel>
  }

  export type DateTimeWithAggregatesFilter<$PrismaModel = never> = {
    equals?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    in?: Date[] | string[]
    notIn?: Date[] | string[]
    lt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    lte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    not?: NestedDateTimeWithAggregatesFilter<$PrismaModel> | Date | string
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedDateTimeFilter<$PrismaModel>
    _max?: NestedDateTimeFilter<$PrismaModel>
  }

  export type WsSessionCountOrderByAggregateInput = {
    token?: SortOrder
    userId?: SortOrder
    expiresAt?: SortOrder
    createdAt?: SortOrder
  }

  export type WsSessionMaxOrderByAggregateInput = {
    token?: SortOrder
    userId?: SortOrder
    expiresAt?: SortOrder
    createdAt?: SortOrder
  }

  export type WsSessionMinOrderByAggregateInput = {
    token?: SortOrder
    userId?: SortOrder
    expiresAt?: SortOrder
    createdAt?: SortOrder
  }

  export type WsGhostCountOrderByAggregateInput = {
    id?: SortOrder
    userId?: SortOrder
    userNick?: SortOrder
    cohort?: SortOrder
    mmr?: SortOrder
    snapshot?: SortOrder
    targeting?: SortOrder
    combatMode?: SortOrder
    rulesVersion?: SortOrder
    wins?: SortOrder
    losses?: SortOrder
    createdAt?: SortOrder
  }

  export type WsGhostAvgOrderByAggregateInput = {
    mmr?: SortOrder
    wins?: SortOrder
    losses?: SortOrder
  }

  export type WsGhostMaxOrderByAggregateInput = {
    id?: SortOrder
    userId?: SortOrder
    userNick?: SortOrder
    cohort?: SortOrder
    mmr?: SortOrder
    snapshot?: SortOrder
    targeting?: SortOrder
    combatMode?: SortOrder
    rulesVersion?: SortOrder
    wins?: SortOrder
    losses?: SortOrder
    createdAt?: SortOrder
  }

  export type WsGhostMinOrderByAggregateInput = {
    id?: SortOrder
    userId?: SortOrder
    userNick?: SortOrder
    cohort?: SortOrder
    mmr?: SortOrder
    snapshot?: SortOrder
    targeting?: SortOrder
    combatMode?: SortOrder
    rulesVersion?: SortOrder
    wins?: SortOrder
    losses?: SortOrder
    createdAt?: SortOrder
  }

  export type WsGhostSumOrderByAggregateInput = {
    mmr?: SortOrder
    wins?: SortOrder
    losses?: SortOrder
  }

  export type WsLadderCohortUserIdCompoundUniqueInput = {
    cohort: string
    userId: string
  }

  export type WsLadderCountOrderByAggregateInput = {
    userId?: SortOrder
    cohort?: SortOrder
    nick?: SortOrder
    trophies?: SortOrder
    score?: SortOrder
    wins?: SortOrder
    hunts?: SortOrder
    updatedAt?: SortOrder
  }

  export type WsLadderAvgOrderByAggregateInput = {
    trophies?: SortOrder
    score?: SortOrder
    wins?: SortOrder
    hunts?: SortOrder
  }

  export type WsLadderMaxOrderByAggregateInput = {
    userId?: SortOrder
    cohort?: SortOrder
    nick?: SortOrder
    trophies?: SortOrder
    score?: SortOrder
    wins?: SortOrder
    hunts?: SortOrder
    updatedAt?: SortOrder
  }

  export type WsLadderMinOrderByAggregateInput = {
    userId?: SortOrder
    cohort?: SortOrder
    nick?: SortOrder
    trophies?: SortOrder
    score?: SortOrder
    wins?: SortOrder
    hunts?: SortOrder
    updatedAt?: SortOrder
  }

  export type WsLadderSumOrderByAggregateInput = {
    trophies?: SortOrder
    score?: SortOrder
    wins?: SortOrder
    hunts?: SortOrder
  }

  export type WsCohortCountOrderByAggregateInput = {
    id?: SortOrder
    startsAt?: SortOrder
    endsAt?: SortOrder
  }

  export type WsCohortMaxOrderByAggregateInput = {
    id?: SortOrder
    startsAt?: SortOrder
    endsAt?: SortOrder
  }

  export type WsCohortMinOrderByAggregateInput = {
    id?: SortOrder
    startsAt?: SortOrder
    endsAt?: SortOrder
  }

  export type WsDailyDayUserIdCompoundUniqueInput = {
    day: string
    userId: string
  }

  export type WsDailyCountOrderByAggregateInput = {
    day?: SortOrder
    userId?: SortOrder
    nick?: SortOrder
    score?: SortOrder
    trophies?: SortOrder
    hunts?: SortOrder
    seed?: SortOrder
    heroId?: SortOrder
    updatedAt?: SortOrder
  }

  export type WsDailyAvgOrderByAggregateInput = {
    score?: SortOrder
    trophies?: SortOrder
    hunts?: SortOrder
  }

  export type WsDailyMaxOrderByAggregateInput = {
    day?: SortOrder
    userId?: SortOrder
    nick?: SortOrder
    score?: SortOrder
    trophies?: SortOrder
    hunts?: SortOrder
    seed?: SortOrder
    heroId?: SortOrder
    updatedAt?: SortOrder
  }

  export type WsDailyMinOrderByAggregateInput = {
    day?: SortOrder
    userId?: SortOrder
    nick?: SortOrder
    score?: SortOrder
    trophies?: SortOrder
    hunts?: SortOrder
    seed?: SortOrder
    heroId?: SortOrder
    updatedAt?: SortOrder
  }

  export type WsDailySumOrderByAggregateInput = {
    score?: SortOrder
    trophies?: SortOrder
    hunts?: SortOrder
  }

  export type WsFriendDuelCountOrderByAggregateInput = {
    code?: SortOrder
    hostGhost?: SortOrder
    hostNick?: SortOrder
    guestGhost?: SortOrder
    guestNick?: SortOrder
    status?: SortOrder
    combatSeed?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
  }

  export type WsFriendDuelMaxOrderByAggregateInput = {
    code?: SortOrder
    hostGhost?: SortOrder
    hostNick?: SortOrder
    guestGhost?: SortOrder
    guestNick?: SortOrder
    status?: SortOrder
    combatSeed?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
  }

  export type WsFriendDuelMinOrderByAggregateInput = {
    code?: SortOrder
    hostGhost?: SortOrder
    hostNick?: SortOrder
    guestGhost?: SortOrder
    guestNick?: SortOrder
    status?: SortOrder
    combatSeed?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
  }

  export type WsCosmeticUserIdItemCompoundUniqueInput = {
    userId: string
    item: string
  }

  export type WsCosmeticCountOrderByAggregateInput = {
    userId?: SortOrder
    item?: SortOrder
    source?: SortOrder
  }

  export type WsCosmeticMaxOrderByAggregateInput = {
    userId?: SortOrder
    item?: SortOrder
    source?: SortOrder
  }

  export type WsCosmeticMinOrderByAggregateInput = {
    userId?: SortOrder
    item?: SortOrder
    source?: SortOrder
  }

  export type FloatFilter<$PrismaModel = never> = {
    equals?: number | FloatFieldRefInput<$PrismaModel>
    in?: number[]
    notIn?: number[]
    lt?: number | FloatFieldRefInput<$PrismaModel>
    lte?: number | FloatFieldRefInput<$PrismaModel>
    gt?: number | FloatFieldRefInput<$PrismaModel>
    gte?: number | FloatFieldRefInput<$PrismaModel>
    not?: NestedFloatFilter<$PrismaModel> | number
  }

  export type WsCardStatCardIdWeekCompoundUniqueInput = {
    cardId: string
    week: string
  }

  export type WsCardStatCountOrderByAggregateInput = {
    cardId?: SortOrder
    week?: SortOrder
    plays?: SortOrder
    wins?: SortOrder
    weight?: SortOrder
  }

  export type WsCardStatAvgOrderByAggregateInput = {
    plays?: SortOrder
    wins?: SortOrder
    weight?: SortOrder
  }

  export type WsCardStatMaxOrderByAggregateInput = {
    cardId?: SortOrder
    week?: SortOrder
    plays?: SortOrder
    wins?: SortOrder
    weight?: SortOrder
  }

  export type WsCardStatMinOrderByAggregateInput = {
    cardId?: SortOrder
    week?: SortOrder
    plays?: SortOrder
    wins?: SortOrder
    weight?: SortOrder
  }

  export type WsCardStatSumOrderByAggregateInput = {
    plays?: SortOrder
    wins?: SortOrder
    weight?: SortOrder
  }

  export type FloatWithAggregatesFilter<$PrismaModel = never> = {
    equals?: number | FloatFieldRefInput<$PrismaModel>
    in?: number[]
    notIn?: number[]
    lt?: number | FloatFieldRefInput<$PrismaModel>
    lte?: number | FloatFieldRefInput<$PrismaModel>
    gt?: number | FloatFieldRefInput<$PrismaModel>
    gte?: number | FloatFieldRefInput<$PrismaModel>
    not?: NestedFloatWithAggregatesFilter<$PrismaModel> | number
    _count?: NestedIntFilter<$PrismaModel>
    _avg?: NestedFloatFilter<$PrismaModel>
    _sum?: NestedFloatFilter<$PrismaModel>
    _min?: NestedFloatFilter<$PrismaModel>
    _max?: NestedFloatFilter<$PrismaModel>
  }

  export type StringFieldUpdateOperationsInput = {
    set?: string
  }

  export type IntFieldUpdateOperationsInput = {
    set?: number
    increment?: number
    decrement?: number
    multiply?: number
    divide?: number
  }

  export type BoolFieldUpdateOperationsInput = {
    set?: boolean
  }

  export type NullableStringFieldUpdateOperationsInput = {
    set?: string | null
  }

  export type DateTimeFieldUpdateOperationsInput = {
    set?: Date | string
  }

  export type FloatFieldUpdateOperationsInput = {
    set?: number
    increment?: number
    decrement?: number
    multiply?: number
    divide?: number
  }

  export type NestedStringFilter<$PrismaModel = never> = {
    equals?: string | StringFieldRefInput<$PrismaModel>
    in?: string[]
    notIn?: string[]
    lt?: string | StringFieldRefInput<$PrismaModel>
    lte?: string | StringFieldRefInput<$PrismaModel>
    gt?: string | StringFieldRefInput<$PrismaModel>
    gte?: string | StringFieldRefInput<$PrismaModel>
    contains?: string | StringFieldRefInput<$PrismaModel>
    startsWith?: string | StringFieldRefInput<$PrismaModel>
    endsWith?: string | StringFieldRefInput<$PrismaModel>
    not?: NestedStringFilter<$PrismaModel> | string
  }

  export type NestedIntFilter<$PrismaModel = never> = {
    equals?: number | IntFieldRefInput<$PrismaModel>
    in?: number[]
    notIn?: number[]
    lt?: number | IntFieldRefInput<$PrismaModel>
    lte?: number | IntFieldRefInput<$PrismaModel>
    gt?: number | IntFieldRefInput<$PrismaModel>
    gte?: number | IntFieldRefInput<$PrismaModel>
    not?: NestedIntFilter<$PrismaModel> | number
  }

  export type NestedBoolFilter<$PrismaModel = never> = {
    equals?: boolean | BooleanFieldRefInput<$PrismaModel>
    not?: NestedBoolFilter<$PrismaModel> | boolean
  }

  export type NestedStringNullableFilter<$PrismaModel = never> = {
    equals?: string | StringFieldRefInput<$PrismaModel> | null
    in?: string[] | null
    notIn?: string[] | null
    lt?: string | StringFieldRefInput<$PrismaModel>
    lte?: string | StringFieldRefInput<$PrismaModel>
    gt?: string | StringFieldRefInput<$PrismaModel>
    gte?: string | StringFieldRefInput<$PrismaModel>
    contains?: string | StringFieldRefInput<$PrismaModel>
    startsWith?: string | StringFieldRefInput<$PrismaModel>
    endsWith?: string | StringFieldRefInput<$PrismaModel>
    not?: NestedStringNullableFilter<$PrismaModel> | string | null
  }

  export type NestedDateTimeFilter<$PrismaModel = never> = {
    equals?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    in?: Date[] | string[]
    notIn?: Date[] | string[]
    lt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    lte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    not?: NestedDateTimeFilter<$PrismaModel> | Date | string
  }

  export type NestedStringWithAggregatesFilter<$PrismaModel = never> = {
    equals?: string | StringFieldRefInput<$PrismaModel>
    in?: string[]
    notIn?: string[]
    lt?: string | StringFieldRefInput<$PrismaModel>
    lte?: string | StringFieldRefInput<$PrismaModel>
    gt?: string | StringFieldRefInput<$PrismaModel>
    gte?: string | StringFieldRefInput<$PrismaModel>
    contains?: string | StringFieldRefInput<$PrismaModel>
    startsWith?: string | StringFieldRefInput<$PrismaModel>
    endsWith?: string | StringFieldRefInput<$PrismaModel>
    not?: NestedStringWithAggregatesFilter<$PrismaModel> | string
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedStringFilter<$PrismaModel>
    _max?: NestedStringFilter<$PrismaModel>
  }

  export type NestedIntWithAggregatesFilter<$PrismaModel = never> = {
    equals?: number | IntFieldRefInput<$PrismaModel>
    in?: number[]
    notIn?: number[]
    lt?: number | IntFieldRefInput<$PrismaModel>
    lte?: number | IntFieldRefInput<$PrismaModel>
    gt?: number | IntFieldRefInput<$PrismaModel>
    gte?: number | IntFieldRefInput<$PrismaModel>
    not?: NestedIntWithAggregatesFilter<$PrismaModel> | number
    _count?: NestedIntFilter<$PrismaModel>
    _avg?: NestedFloatFilter<$PrismaModel>
    _sum?: NestedIntFilter<$PrismaModel>
    _min?: NestedIntFilter<$PrismaModel>
    _max?: NestedIntFilter<$PrismaModel>
  }

  export type NestedFloatFilter<$PrismaModel = never> = {
    equals?: number | FloatFieldRefInput<$PrismaModel>
    in?: number[]
    notIn?: number[]
    lt?: number | FloatFieldRefInput<$PrismaModel>
    lte?: number | FloatFieldRefInput<$PrismaModel>
    gt?: number | FloatFieldRefInput<$PrismaModel>
    gte?: number | FloatFieldRefInput<$PrismaModel>
    not?: NestedFloatFilter<$PrismaModel> | number
  }

  export type NestedBoolWithAggregatesFilter<$PrismaModel = never> = {
    equals?: boolean | BooleanFieldRefInput<$PrismaModel>
    not?: NestedBoolWithAggregatesFilter<$PrismaModel> | boolean
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedBoolFilter<$PrismaModel>
    _max?: NestedBoolFilter<$PrismaModel>
  }

  export type NestedStringNullableWithAggregatesFilter<$PrismaModel = never> = {
    equals?: string | StringFieldRefInput<$PrismaModel> | null
    in?: string[] | null
    notIn?: string[] | null
    lt?: string | StringFieldRefInput<$PrismaModel>
    lte?: string | StringFieldRefInput<$PrismaModel>
    gt?: string | StringFieldRefInput<$PrismaModel>
    gte?: string | StringFieldRefInput<$PrismaModel>
    contains?: string | StringFieldRefInput<$PrismaModel>
    startsWith?: string | StringFieldRefInput<$PrismaModel>
    endsWith?: string | StringFieldRefInput<$PrismaModel>
    not?: NestedStringNullableWithAggregatesFilter<$PrismaModel> | string | null
    _count?: NestedIntNullableFilter<$PrismaModel>
    _min?: NestedStringNullableFilter<$PrismaModel>
    _max?: NestedStringNullableFilter<$PrismaModel>
  }

  export type NestedIntNullableFilter<$PrismaModel = never> = {
    equals?: number | IntFieldRefInput<$PrismaModel> | null
    in?: number[] | null
    notIn?: number[] | null
    lt?: number | IntFieldRefInput<$PrismaModel>
    lte?: number | IntFieldRefInput<$PrismaModel>
    gt?: number | IntFieldRefInput<$PrismaModel>
    gte?: number | IntFieldRefInput<$PrismaModel>
    not?: NestedIntNullableFilter<$PrismaModel> | number | null
  }

  export type NestedDateTimeWithAggregatesFilter<$PrismaModel = never> = {
    equals?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    in?: Date[] | string[]
    notIn?: Date[] | string[]
    lt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    lte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    not?: NestedDateTimeWithAggregatesFilter<$PrismaModel> | Date | string
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedDateTimeFilter<$PrismaModel>
    _max?: NestedDateTimeFilter<$PrismaModel>
  }

  export type NestedFloatWithAggregatesFilter<$PrismaModel = never> = {
    equals?: number | FloatFieldRefInput<$PrismaModel>
    in?: number[]
    notIn?: number[]
    lt?: number | FloatFieldRefInput<$PrismaModel>
    lte?: number | FloatFieldRefInput<$PrismaModel>
    gt?: number | FloatFieldRefInput<$PrismaModel>
    gte?: number | FloatFieldRefInput<$PrismaModel>
    not?: NestedFloatWithAggregatesFilter<$PrismaModel> | number
    _count?: NestedIntFilter<$PrismaModel>
    _avg?: NestedFloatFilter<$PrismaModel>
    _sum?: NestedFloatFilter<$PrismaModel>
    _min?: NestedFloatFilter<$PrismaModel>
    _max?: NestedFloatFilter<$PrismaModel>
  }



  /**
   * Batch Payload for updateMany & deleteMany & createMany
   */

  export type BatchPayload = {
    count: number
  }

  /**
   * DMMF
   */
  export const dmmf: runtime.BaseDMMF
}
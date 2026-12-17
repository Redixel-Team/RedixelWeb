/* tslint:disable */
/* eslint-disable */

/**
 * Starts the engine again after [`shutdown`] settled, without
 * loading the module anew. Fails while an engine still runs.
 */
export function restart(): void;

/**
 * Stops the engine, its loop and its use of the GPU, for the page
 * to start another; the promise settles once it has stopped.
 */
export function shutdown(): Promise<any>;

export function wasm_main(): void;

export type InitInput = RequestInfo | URL | Response | BufferSource | WebAssembly.Module;

export interface InitOutput {
    readonly memory: WebAssembly.Memory;
    readonly restart: () => [number, number];
    readonly shutdown: () => any;
    readonly wasm_main: () => void;
    readonly wasm_bindgen_66eb2de5581ac4d3___convert__closures_____invoke___js_sys_cd1e198f4d214fc8___Array__web_sys_3623fb1ba063a993___features__gen_ResizeObserver__ResizeObserver______true_: (a: number, b: number, c: any, d: any) => void;
    readonly wasm_bindgen_66eb2de5581ac4d3___convert__closures_____invoke___js_sys_cd1e198f4d214fc8___Function_fn_wasm_bindgen_66eb2de5581ac4d3___JsValue_____wasm_bindgen_66eb2de5581ac4d3___sys__Undefined___js_sys_cd1e198f4d214fc8___Function_fn_wasm_bindgen_66eb2de5581ac4d3___JsValue_____wasm_bindgen_66eb2de5581ac4d3___sys__Undefined_______true_: (a: number, b: number, c: any, d: any) => void;
    readonly wasm_bindgen_66eb2de5581ac4d3___convert__closures_____invoke___wasm_bindgen_66eb2de5581ac4d3___JsValue__core_6a51abefd5362b2___result__Result_____wasm_bindgen_66eb2de5581ac4d3___JsError___true_: (a: number, b: number, c: any) => [number, number];
    readonly wasm_bindgen_66eb2de5581ac4d3___convert__closures_____invoke___wasm_bindgen_66eb2de5581ac4d3___sys__JsOption_wgpu_36318ca1e6ae301d___backend__webgpu__webgpu_sys__gen_GpuError__GpuError___core_6a51abefd5362b2___result__Result_____wasm_bindgen_66eb2de5581ac4d3___JsError___true_: (a: number, b: number, c: any) => [number, number];
    readonly wasm_bindgen_66eb2de5581ac4d3___convert__closures_____invoke___wasm_bindgen_66eb2de5581ac4d3___sys__JsOption_wgpu_36318ca1e6ae301d___backend__webgpu__webgpu_sys__gen_GpuError__GpuError___core_6a51abefd5362b2___result__Result_____wasm_bindgen_66eb2de5581ac4d3___JsError___true__16: (a: number, b: number, c: any) => [number, number];
    readonly wasm_bindgen_66eb2de5581ac4d3___convert__closures_____invoke___wasm_bindgen_66eb2de5581ac4d3___sys__JsOption_wgpu_36318ca1e6ae301d___backend__webgpu__webgpu_sys__gen_GpuError__GpuError___core_6a51abefd5362b2___result__Result_____wasm_bindgen_66eb2de5581ac4d3___JsError___true__17: (a: number, b: number, c: any) => [number, number];
    readonly wasm_bindgen_66eb2de5581ac4d3___convert__closures_____invoke___web_sys_3623fb1ba063a993___features__gen_WebTransportBidirectionalStream__WebTransportBidirectionalStream__core_6a51abefd5362b2___result__Result_____wasm_bindgen_66eb2de5581ac4d3___JsError___true_: (a: number, b: number, c: any) => [number, number];
    readonly wasm_bindgen_66eb2de5581ac4d3___convert__closures_____invoke___core_6a51abefd5362b2___option__Option_web_sys_3623fb1ba063a993___features__gen_Blob__Blob_______true_: (a: number, b: number, c: number) => void;
    readonly wasm_bindgen_66eb2de5581ac4d3___convert__closures_____invoke___wasm_bindgen_66eb2de5581ac4d3___JsValue______true_: (a: number, b: number, c: any) => void;
    readonly wasm_bindgen_66eb2de5581ac4d3___convert__closures_____invoke___wasm_bindgen_66eb2de5581ac4d3___JsValue______true__11: (a: number, b: number, c: any) => void;
    readonly wasm_bindgen_66eb2de5581ac4d3___convert__closures_____invoke___wasm_bindgen_66eb2de5581ac4d3___JsValue______true__12: (a: number, b: number, c: any) => void;
    readonly wasm_bindgen_66eb2de5581ac4d3___convert__closures_____invoke___wasm_bindgen_66eb2de5581ac4d3___JsValue______true__13: (a: number, b: number, c: any) => void;
    readonly wasm_bindgen_66eb2de5581ac4d3___convert__closures_____invoke___wasm_bindgen_66eb2de5581ac4d3___JsValue______true__15: (a: number, b: number, c: any) => void;
    readonly wasm_bindgen_66eb2de5581ac4d3___convert__closures_____invoke___wasm_bindgen_66eb2de5581ac4d3___JsValue______true__7: (a: number, b: number, c: any) => void;
    readonly wasm_bindgen_66eb2de5581ac4d3___convert__closures_____invoke___wasm_bindgen_66eb2de5581ac4d3___JsValue______true__8: (a: number, b: number, c: any) => void;
    readonly wasm_bindgen_66eb2de5581ac4d3___convert__closures_____invoke___wasm_bindgen_66eb2de5581ac4d3___JsValue______true__9: (a: number, b: number, c: any) => void;
    readonly wasm_bindgen_66eb2de5581ac4d3___convert__closures_____invoke_______true_: (a: number, b: number) => void;
    readonly wasm_bindgen_66eb2de5581ac4d3___convert__closures_____invoke_______true__1_: (a: number, b: number) => void;
    readonly __wbindgen_malloc: (a: number, b: number) => number;
    readonly __wbindgen_realloc: (a: number, b: number, c: number, d: number) => number;
    readonly __wbindgen_free: (a: number, b: number, c: number) => void;
    readonly __externref_table_alloc: () => number;
    readonly __wbindgen_externrefs: WebAssembly.Table;
    readonly __wbindgen_exn_store: (a: number) => void;
    readonly __externref_drop_slice: (a: number, b: number) => void;
    readonly __wbindgen_destroy_closure: (a: number, b: number) => void;
    readonly __externref_table_dealloc: (a: number) => void;
    readonly __wbindgen_start: () => void;
}

export type SyncInitInput = BufferSource | WebAssembly.Module;

/**
 * Instantiates the given `module`, which can either be bytes or
 * a precompiled `WebAssembly.Module`.
 *
 * @param {{ module: SyncInitInput }} module - Passing `SyncInitInput` directly is deprecated.
 *
 * @returns {InitOutput}
 */
export function initSync(module: { module: SyncInitInput } | SyncInitInput): InitOutput;

/**
 * If `module_or_path` is {RequestInfo} or {URL}, makes a request and
 * for everything else, calls `WebAssembly.instantiate` directly.
 *
 * @param {{ module_or_path: InitInput | Promise<InitInput> }} module_or_path - Passing `InitInput` directly is deprecated.
 *
 * @returns {Promise<InitOutput>}
 */
export default function __wbg_init (module_or_path?: { module_or_path: InitInput | Promise<InitInput> } | InitInput | Promise<InitInput>): Promise<InitOutput>;

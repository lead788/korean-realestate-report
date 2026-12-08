export interface ApickOptions {
	/** 에이픽 인증키. 생략하면 APICK_API_KEY 환경변수를 씁니다. */
	apiKey?: string;
	/** true 이면 요금이 차감되지 않는 고정 응답(/test)으로 호출합니다. */
	test?: boolean;
	baseUrl?: string;
	timeoutMs?: number;
}
export interface PollOptions extends ApickOptions { intervalMs?: number; waitTimeoutMs?: number; format?: "pdf" | "json"; }
export interface ApickResponse<T = Record<string, unknown>> {
	data: T;
	api: { success: boolean; cost: number; ms?: number; pl_id?: number };
}
export interface ApickPdfResult { status: number; contentType: string; buffer: Buffer; }
export interface ApickWaiting { status: 202; waiting: true; retryAfter: number | null; data: unknown; api?: unknown; }
export class ApickError extends Error {
	status: number;
	code: string | null;
	response: unknown;
}

export interface CreateRealEstateReportInput {
	/** 법정동코드 10자리 */
	bjd_code: string;
	/** 지번 본번 */
	bonbun: string;
	/** 지번 부번 */
	bubun?: string;
	/** 1(대지, 기본) 또는 2(산) */
	division?: string;
	/** 표시용 주소(최대 200자) */
	address?: string;
	/** 같은 요청의 중복 접수를 막는 키 */
	idempotency_key?: string;
}
/** 부동산종합보고서 생성 접수 */
export function createRealEstateReport(input: CreateRealEstateReportInput, options?: ApickOptions): Promise<ApickResponse>;

export interface GetRealEstateReportInput {
	/** 접수 응답의 job_id 입니다. */
	job_id: string;
}
/** 보고서 작업 상태 조회 */
export function getRealEstateReport(input: GetRealEstateReportInput, options?: ApickOptions): Promise<ApickPdfResult | ApickWaiting | ApickResponse>;

export interface DownloadRealEstateReportPdfInput {
	/** 접수 응답의 job_id 입니다. */
	job_id: string;
}
/** 완성된 보고서 PDF 내려받기 */
export function downloadRealEstateReportPdf(input: DownloadRealEstateReportPdfInput, options?: ApickOptions): Promise<ApickResponse>;

export function waitForRealEstateReport(id: string, options?: PollOptions): Promise<ApickPdfResult | ApickResponse>;

export interface ApickClient {
	createRealEstateReport(input: CreateRealEstateReportInput, options?: ApickOptions): Promise<ApickResponse>;
	getRealEstateReport(input: GetRealEstateReportInput, options?: ApickOptions): Promise<ApickPdfResult | ApickWaiting | ApickResponse>;
	downloadRealEstateReportPdf(input: DownloadRealEstateReportPdfInput, options?: ApickOptions): Promise<ApickResponse>;
	waitForRealEstateReport(id: string, options?: PollOptions): Promise<ApickPdfResult | ApickResponse>;
}
export function createClient(defaults?: ApickOptions): ApickClient;
declare const main: typeof createRealEstateReport;
export default main;

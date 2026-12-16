# korean-realestate-report — 부동산종합보고서 PDF 자동 생성 (Korean real estate comprehensive report PDF generator)

[![npm](https://img.shields.io/npm/v/korean-realestate-report.svg)](https://www.npmjs.com/package/korean-realestate-report) [![license](https://img.shields.io/npm/l/korean-realestate-report.svg)](LICENSE)

[![부동산종합보고서 PDF 자동 생성 — 에이픽 API](https://raw.githubusercontent.com/lead788/korean-realestate-report/main/assets/hero.png)](https://apick.app/?utm_source=github&utm_medium=lib&utm_campaign=korean-realestate-report)

**지번 정보로 토지·건물 대장 정보와 도면을 모은 부동산종합보고서(PDF)를 만드는 Node.js 라이브러리.**

**Generate a comprehensive Korean real estate report PDF from a parcel address.**

> **지금 무료로 시작하세요 / Start free now** — [에이픽 회원가입](https://apick.app/?utm_source=github&utm_medium=lib&utm_campaign=korean-realestate-report) 한 번이면 무료 포인트로 바로 호출해 볼 수 있고, 더 쓰고 싶을 때만 충전하면 됩니다. / Sign up at [APICK](https://apick.app/?utm_source=github&utm_medium=lib&utm_campaign=korean-realestate-report) and call the API right away with free points; top up only when you need more.

의존성 없음 · Node.js 18+ · TypeScript 타입 포함 · ESM/CommonJS 지원

Zero dependencies · Node.js 18+ · TypeScript types included · ESM and CommonJS

[에이픽 사이트 Site](https://apick.app/?utm_source=github&utm_medium=lib&utm_campaign=korean-realestate-report) · [인증키 발급 Get a key](https://apick.app/my_page?utm_source=github&utm_medium=lib&utm_campaign=korean-realestate-report) · [개발가이드 Guide](https://apick.app/dev_guide/realestate_report?utm_source=github&utm_medium=lib&utm_campaign=korean-realestate-report) · [REST 연동 가이드 REST guide](https://apick.app/dev_guide/start?utm_source=github&utm_medium=lib&utm_campaign=korean-realestate-report) · [전체 API All APIs](https://apick.app/all_products_list?utm_source=github&utm_medium=lib&utm_campaign=korean-realestate-report)

> 이 기능은 [에이픽(APICK)](https://apick.app/?utm_source=github&utm_medium=lib&utm_campaign=korean-realestate-report)의 일부입니다. **인증키 하나로 계좌·신분증·사업자·등기·차량·부동산·택배·OCR·AI 생성까지 에이픽의 모든 API를 그대로 쓸 수 있습니다.**
>
> This is one feature of [APICK](https://apick.app/?utm_source=github&utm_medium=lib&utm_campaign=korean-realestate-report). **One API key gives you every APICK API — account and ID checks, business and corporate data, registry, vehicles, real estate, parcel tracking, OCR and AI generation.**

## 개요 / Overview

`korean-realestate-report`는 에이픽(APICK) REST API 중 **부동산종합보고서 PDF 자동 생성** 기능을 Node.js 에서 바로 호출하도록 감싼 의존성 없는 클라이언트입니다. 지번 정보로 토지·건물 대장 정보와 도면을 모은 부동산종합보고서(PDF)를 만드는 Node.js 라이브러리.

- 제공 함수 2개: `createRealEstateReport()`, `downloadRealEstateReportPdf()`.
- 대표 함수 `createRealEstateReport()` — 부동산종합보고서 생성 접수 (필수 입력: `bjd_code`, `bonbun`).
- 요청과 응답은 JSON 입니다. 인증키는 `APICK_API_KEY` 환경변수 또는 `{ apiKey }` 옵션으로 넘깁니다.
- 요금이 차감되지 않는 `{ test: true }` 체험 호출과, 요금 없는 오류 응답을 제공합니다.

`korean-realestate-report` is a zero-dependency Node.js client for the **Korean real estate comprehensive report PDF generator** feature of the APICK REST API. Generate a comprehensive Korean real estate report PDF from a parcel address.

- 2 functions: `createRealEstateReport()`, `downloadRealEstateReportPdf()`.
- Main function `createRealEstateReport()` — Comprehensive real estate report job request (required input: `bjd_code`, `bonbun`).
- Requests and responses are JSON. Pass the API key with the `APICK_API_KEY` environment variable or the `{ apiKey }` option.
- A free `{ test: true }` mode returns a fixed sample response without charging points; error responses are never charged.

| 함수 Function | 하는 일 | What it does | 요금 Price |
| --- | --- | --- | --- |
| `createRealEstateReport()` | 부동산종합보고서 생성 접수 | Comprehensive real estate report job request | 건당 100P(접수 시 예약, 완료 시 확정, 실패 시 환불) |
| `getRealEstateReport()` | 보고서 작업 상태 조회 | Report job status lookup | 개발가이드 참고 / See guide |
| `downloadRealEstateReportPdf()` | 완성된 보고서 PDF 내려받기 | Download completed report PDF | 추가 요금 없음 |
| `waitForRealEstateReport(id)` | 접수한 작업이 끝날 때까지 기다려 결과를 돌려줍니다 | Waits until the submitted job finishes, then returns the result | - |

요금은 실제 호출 기준으로 차감되며 오류 응답은 차감되지 않습니다. / Points are charged per successful call; error responses are free. 자세한 단가는 [개발가이드](https://apick.app/dev_guide/realestate_report?utm_source=github&utm_medium=lib&utm_campaign=korean-realestate-report)에 있습니다. / Full pricing is in the [developer guide](https://apick.app/dev_guide/realestate_report?utm_source=github&utm_medium=lib&utm_campaign=korean-realestate-report).

## 30초 시작 / Quick start

```bash
npm install korean-realestate-report
```

```js
const { createRealEstateReport } = require('korean-realestate-report');

// 인증키는 APICK_API_KEY 환경변수 또는 { apiKey } 옵션으로 전달합니다.
// Pass the API key via the APICK_API_KEY environment variable or the { apiKey } option.
const result = await createRealEstateReport({ bjd_code: 'sample-bjd_code', bonbun: 'sample-bonbun' });
console.log(result.data);
```

[![부동산종합보고서 생성 접수 호출 코드와 응답 샘플](https://raw.githubusercontent.com/lead788/korean-realestate-report/main/assets/sample.png)](https://apick.app/dev_guide/realestate_report?utm_source=github&utm_medium=lib&utm_campaign=korean-realestate-report)

## 에이픽 인증키 발급받기 / Get an APICK API key

[![가입부터 첫 호출까지 4단계](https://raw.githubusercontent.com/lead788/korean-realestate-report/main/assets/flow.png)](https://apick.app/?utm_source=github&utm_medium=lib&utm_campaign=korean-realestate-report)

1. [에이픽 사이트](https://apick.app/?utm_source=github&utm_medium=lib&utm_campaign=korean-realestate-report)에서 회원가입합니다. 승인·심사·계약은 없고, 가입하면 무료 포인트가 지급됩니다. / Sign up at [APICK](https://apick.app/?utm_source=github&utm_medium=lib&utm_campaign=korean-realestate-report). No approval or contract is needed, and free points are granted on sign-up.
2. 로그인한 뒤 [마이페이지](https://apick.app/my_page?utm_source=github&utm_medium=lib&utm_campaign=korean-realestate-report)의 내 정보에서 API 인증키를 발급받아 복사합니다. / After logging in, copy your API key from [My page](https://apick.app/my_page?utm_source=github&utm_medium=lib&utm_campaign=korean-realestate-report).
3. 환경변수로 등록합니다. 코드에는 키를 직접 적지 않는 것을 권장합니다. / Store it in an environment variable instead of hard-coding it.

```bash
# macOS / Linux
export APICK_API_KEY=YOUR_API_KEY

# Windows PowerShell
$env:APICK_API_KEY = "YOUR_API_KEY"
```

같은 인증키로 이 패키지뿐 아니라 에이픽의 모든 API를 쓸 수 있습니다. / The same key works for every APICK API. [시작하기 가이드 Getting started](https://apick.app/dev_guide/start?utm_source=github&utm_medium=lib&utm_campaign=korean-realestate-report)

## 먼저 요금 없이 체험하기 / Try it for free first

[![무료 포인트와 무료 체험 안내](https://raw.githubusercontent.com/lead788/korean-realestate-report/main/assets/free-start.png)](https://apick.app/?utm_source=github&utm_medium=lib&utm_campaign=korean-realestate-report)

`{ test: true }` 옵션(또는 REST 주소 끝의 `/test`)을 주면 포인트가 차감되지 않는 고정 응답으로 연동을 확인할 수 있습니다. 응답 값은 형식 확인용 예시이며 실제 조회 결과가 아닙니다. / With `{ test: true }` (or `/test` at the end of a REST path) you get a fixed sample response and no points are charged. The values are format examples, not real lookup results.

```js
await createRealEstateReport({ bjd_code: 'sample-bjd_code', bonbun: 'sample-bonbun' }, { test: true });
```

```bash
node -e "require('korean-realestate-report').createRealEstateReport({'bjd_code':'sample-bjd_code','bonbun':'sample-bonbun'}, { test: true }).then(console.log)"
```

## REST API 로 직접 호출하기 / Call the REST API directly

라이브러리 없이 어떤 언어에서든 HTTP 로 호출할 수 있습니다. 요청 주소는 `https://apick.app`, 인증은 `Authorization: Bearer <인증키>` 헤더입니다. / You can call it from any language over HTTP. Base URL `https://apick.app`, authentication via the `Authorization: Bearer <API key>` header.

**부동산종합보고서 생성 접수 / Comprehensive real estate report job request** — 요금 없이 먼저 확인(`/test`) / free check first (`/test`):

```bash
curl -X POST https://apick.app/rest/realestate_report_jobs/test \
  -H "Authorization: Bearer YOUR_API_KEY" \
  -H "Content-Type: application/json" \
  -d '{"bjd_code":"sample-bjd_code","bonbun":"sample-bonbun"}'
```

실제 호출은 같은 요청에서 주소의 `/test` 만 빼면 됩니다. / For a real call, drop `/test` from the URL:

```bash
curl -X POST https://apick.app/rest/realestate_report_jobs \
  -H "Authorization: Bearer YOUR_API_KEY" \
  -H "Content-Type: application/json" \
  -d '{"bjd_code":"sample-bjd_code","bonbun":"sample-bonbun"}'
```

- 성공하면 JSON(또는 PDF 파일)이 오고, 오류는 HTTP 상태와 `error` 정보로 옵니다. 오류 응답은 요금이 차감되지 않습니다. / Success returns JSON (or a PDF file); errors return an HTTP status and `error` details, and are not charged.
- 모든 입력값·응답 예시·오류 코드는 [부동산종합보고서 생성 접수 개발가이드](https://apick.app/dev_guide/realestate_report?utm_source=github&utm_medium=lib&utm_campaign=korean-realestate-report)에 있습니다. / Every input, response example and error code is in the [developer guide](https://apick.app/dev_guide/realestate_report?utm_source=github&utm_medium=lib&utm_campaign=korean-realestate-report).

## 사용법 / Usage

함수마다 호출 방법, 입력값(한국어·영어 설명), 응답 샘플, 응답 필드, 오류를 정리했습니다. / For each function: how to call it, inputs (Korean and English descriptions), a sample response, response fields and errors.

### `createRealEstateReport(input, options?)` — 부동산종합보고서 생성 접수 / Comprehensive real estate report job request

- **하는 일 / Purpose**: 부동산종합보고서 생성 접수 / Comprehensive real estate report job request. REST `POST /rest/realestate_report_jobs`, 건당 100P(접수 시 예약, 완료 시 확정, 실패 시 환불) / 건당 100P(접수 시 예약, 완료 시 확정, 실패 시 환불).
- **필수 입력 / Required input**: `bjd_code`, `bonbun`.

호출 예 / Example call:

```js
const { createRealEstateReport } = require('korean-realestate-report');
const result = await createRealEstateReport({ bjd_code: 'sample-bjd_code', bonbun: 'sample-bonbun' });
console.log(result);
```

**입력값 / Parameters**

| 이름 Name | 타입 Type | 필수 Required | 설명 | Description |
| --- | --- | --- | --- | --- |
| `bjd_code` | string | 필수 / Required | 법정동코드 10자리 | Legal-dong code, 10 digits |
| `bonbun` | string | 필수 / Required | 지번 본번 | Lot main number |
| `bubun` | string | 선택 / Optional | 지번 부번 | Lot sub number |
| `division` | string | 선택 / Optional | 1(대지, 기본) 또는 2(산) | 1 (land, default) or 2 (mountain) |
| `address` | string | 선택 / Optional | 표시용 주소(최대 200자) | Display address (up to 200 characters) |
| `idempotency_key` | string | 선택 / Optional | 같은 요청의 중복 접수를 막는 키 | Key that prevents duplicate submission of the same request |

**응답 / Response** — 이 함수는 JSON 본문 또는 파일(PDF·이미지 등)을 돌려줍니다. 항목별 응답 예시는 개발가이드를 참고하세요. / This function returns a JSON body or a file (PDF, image, etc.). See the developer guide for response examples.

### `getRealEstateReport(input, options?)` — 보고서 작업 상태 조회 / Report job status lookup

- **하는 일 / Purpose**: 보고서 작업 상태 조회 / Report job status lookup. REST `POST /rest/realestate_report_jobs/status`, 개발가이드 참고 / See guide.
- **필수 입력 / Required input**: `job_id`.

호출 예 / Example call:

```js
const { getRealEstateReport } = require('korean-realestate-report');
const result = await getRealEstateReport({ job_id: 'JOB_ID' });
console.log(result);
```

**입력값 / Parameters**

| 이름 Name | 타입 Type | 필수 Required | 설명 | Description |
| --- | --- | --- | --- | --- |
| `job_id` | string | 필수 / Required | 접수 응답의 job_id 입니다. | job_id from the submission response. |

**응답 / Response** — 이 함수는 JSON 본문 또는 파일(PDF·이미지 등)을 돌려줍니다. 항목별 응답 예시는 개발가이드를 참고하세요. / This function returns a JSON body or a file (PDF, image, etc.). See the developer guide for response examples.

### `downloadRealEstateReportPdf(input, options?)` — 완성된 보고서 PDF 내려받기 / Download completed report PDF

- **하는 일 / Purpose**: 완성된 보고서 PDF 내려받기 / Download completed report PDF. REST `POST /rest/realestate_report_jobs/pdf`, 추가 요금 없음 / 추가 요금 없음.
- **필수 입력 / Required input**: `job_id`.

호출 예 / Example call:

```js
const { downloadRealEstateReportPdf } = require('korean-realestate-report');
const result = await downloadRealEstateReportPdf({ job_id: 'JOB_ID' });
console.log(result);
```

**입력값 / Parameters**

| 이름 Name | 타입 Type | 필수 Required | 설명 | Description |
| --- | --- | --- | --- | --- |
| `job_id` | string | 필수 / Required | 접수 응답의 job_id 입니다. | job_id from the submission response. |

**응답 샘플 / Sample response** — 값은 가상 예시입니다. / Values are fictional.

```json
// application/pdf 파일 본문(Buffer)을 돌려줍니다.
```

## 옵션 / Options

```js
{ apiKey, test, baseUrl, timeoutMs }
```

- `apiKey` — 생략하면 `APICK_API_KEY` 환경변수를 사용합니다. / Falls back to the `APICK_API_KEY` environment variable.
- `test` — `true` 이면 요금 없는 고정 응답으로 호출합니다. / `true` uses the free fixed-response test mode.
- `baseUrl`, `timeoutMs` — 주소와 제한 시간(밀리초)을 바꿉니다. / Override the base URL and the timeout in milliseconds.
- 실패하면 `ApickError`(`status`, `code`, `message`, `response`)를 던집니다. / Failures throw `ApickError` (`status`, `code`, `message`, `response`).

## 접수형 작업 기다리기 / Wait for a submitted job — `waitForRealEstateReport`

```js
const { createRealEstateReport, waitForRealEstateReport } = require('korean-realestate-report');
const accepted = await createRealEstateReport({ bjd_code: 'sample-bjd_code', bonbun: 'sample-bonbun' });
// 작업이 끝날 때까지 기다린 뒤 결과를 돌려줍니다. / Waits until the job finishes, then returns the result.
const result = await waitForRealEstateReport(accepted.data.job_id);
```

## AI 에이전트로 쓰기 / Use from AI agents

Claude·Cursor 같은 MCP 클라이언트에서는 [`apick-mcp`](https://www.npmjs.com/package/apick-mcp)로 에이픽 도구를 바로 쓸 수 있습니다. / MCP clients such as Claude or Cursor can use APICK tools directly through [`apick-mcp`](https://www.npmjs.com/package/apick-mcp).

## 에이픽 하나로 모든 API / One key, every API

[![에이픽이 제공하는 API 분야](https://raw.githubusercontent.com/lead788/korean-realestate-report/main/assets/all-apis.png)](https://apick.app/all_products_list?utm_source=github&utm_medium=lib&utm_campaign=korean-realestate-report)

이 패키지는 에이픽이 제공하는 수많은 API 중 하나입니다. 같은 인증키로 다른 기능을 추가해도 새 계약·새 심사·새 연동 방식이 필요 없습니다. / This package is one of many APICK APIs. Adding another feature needs no new contract, review or integration style.

- **가입 한 번으로 시작 / Start with one sign-up** — 승인·심사·계약 없이 회원가입만으로 바로 연동합니다. / No approval or contract.
- **필요한 기능을 그때그때 추가 / Add features as you need** — 계좌·본인 확인, 사업자·기업 정보, 등기부등본, 차량·부동산, 택배, 주소, 문서 OCR, 음성·이미지·영상 생성까지 같은 인증키와 같은 요청 형식입니다. / Account and identity checks, business data, registry, vehicles, real estate, parcels, addresses, document OCR and voice/image/video generation share one key and one request style.
- **쓴 만큼만, 가격은 모두 공개 / Pay for what you use** — 월 고정비 없이 건당 판매가를 먼저 확인하고, 정상 처리된 요청에만 포인트가 차감됩니다. / No monthly fee; per-call prices are public and only successful requests are charged.
- **체험부터 무료로 / Free to try** — `test: true` 옵션은 요금 없이 응답 형식을 확인합니다. / `test: true` shows the response format at no cost.
- **개발자도, 비개발자도 / For developers and non-developers** — REST·npm 라이브러리·AI 도구(MCP)로 같은 요금에 연결하고, 개발 없이 사이트에서 바로 쓰는 업무도 있습니다. / Connect through REST, npm or MCP at the same price, or use many tasks on the website without coding.

[에이픽에서 전체 API 보기 / Browse all APIs](https://apick.app/all_products_list?utm_source=github&utm_medium=lib&utm_campaign=korean-realestate-report) · [다른 기능별 패키지 모음 / More packages](https://github.com/lead788/awesome-korean-api)

## 지금 시작하기 / Get started now

1. **[무료 회원가입](https://apick.app/?utm_source=github&utm_medium=lib&utm_campaign=korean-realestate-report)** — 승인·계약 없이 1분이면 끝나고 무료 포인트가 지급됩니다. / Sign up in a minute — no approval or contract, free points included.
2. **[인증키 발급](https://apick.app/my_page?utm_source=github&utm_medium=lib&utm_campaign=korean-realestate-report)** 후 `test: true` 로 무료 체험 → 실제 호출로 전환. / Get your key, try `test: true` for free, then switch to real calls.
3. **필요한 만큼 충전** — 로그인 후 사이트에서 포인트를 충전하면 같은 인증키로 에이픽의 모든 API를 쓸 수 있습니다. 월 고정비 없이 쓴 만큼만 차감됩니다. / Top up points on the site when you need more; one key works for every APICK API, with no monthly fee.

**[→ 에이픽에서 무료로 시작하기 / Start free at APICK](https://apick.app/?utm_source=github&utm_medium=lib&utm_campaign=korean-realestate-report)**

## 에이픽이 지원하는 전체 상품 (435개)

에이픽의 모든 상품은 **같은 인증키 하나**로 쓸 수 있습니다. 상품마다 이용 방법은 세 가지입니다.

| 이용 방법 | 안내 |
| --- | --- |
| 기능별 패키지 | 아래 표의 "기능별 패키지"에 있는 상품은 `npm install <패키지>` 로 설치해 바로 씁니다. 저장소는 `https://github.com/lead788/<패키지>` 입니다. |
| 통합 SDK [`apick-api`](https://www.npmjs.com/package/apick-api) · AI 도구 [`apick-mcp`](https://www.npmjs.com/package/apick-mcp) | 별도 패키지가 없는 상품을 포함해 **모든 상품**을 쓸 수 있습니다. 코드에서는 `apick-api`, Claude·Cursor 같은 AI 에이전트에서는 `apick-mcp` 를 쓰세요. |
| REST API | 어떤 언어에서든 HTTP 로 **모든 상품**을 호출합니다. [REST 연동 가이드](https://apick.app/dev_guide/start?utm_source=github&utm_medium=readme&utm_campaign=korean-realestate-report)와 [전체 상품 목록](https://apick.app/all_products_list?utm_source=github&utm_medium=readme&utm_campaign=korean-realestate-report)에서 입력값과 응답을 확인하세요. |

기능별 패키지 116종을 한곳에 모은 목록은 [awesome-korean-api](https://github.com/lead788/awesome-korean-api) 에서도 볼 수 있습니다. 패키지가 없는 상품도 `apick-api`·`apick-mcp`·REST API 로 같은 요금에 쓸 수 있습니다.

<details>
<summary><b>계좌·본인 확인 (26개)</b></summary>

| 분류 | 기능별 패키지 (npm·GitHub) | 패키지 없이 `apick-api`·`apick-mcp`·REST API 로 쓰는 상품 |
| --- | --- | --- |
| 진위 확인 | [`korean-tax-verify`](https://www.npmjs.com/package/korean-tax-verify) — 전자세금계산서 발급사실 확인<br>[`korean-id-verify`](https://www.npmjs.com/package/korean-id-verify) — (텍스트) 주민등록증 진위 확인, (텍스트) 운전면허증 진위 확인, (텍스트) 여권 진위 확인, (텍스트) 주민등록등본 진위 확인, (텍스트) 외국인등록증 진위 확인<br>[`korean-id-image-verify`](https://www.npmjs.com/package/korean-id-image-verify) — (이미지·PDF) 주민등록증 진위 확인, (이미지·PDF) 운전면허증 진위 확인, (이미지·PDF) 여권 진위 확인<br>[`korean-document-authenticity`](https://www.npmjs.com/package/korean-document-authenticity) — (이미지·PDF) 주민등록등본 진위 확인, (이미지·PDF) 외국인등록증 진위 확인<br>[`korean-name-rrn-verify`](https://www.npmjs.com/package/korean-name-rrn-verify) — 성명/주민등록번호 실명확인 | - |
| 금융 | [`korean-transfer-1won`](https://www.npmjs.com/package/korean-transfer-1won) — 1원 인증<br>[`korean-interest-rate`](https://www.npmjs.com/package/korean-interest-rate) — 대출금리 조회, 국제금리 조회<br>[`korean-account-holder`](https://www.npmjs.com/package/korean-account-holder) — 계좌 예금주 실명 조회, 은행코드 조회 | - |
| 정보 조회 | [`korean-pccc`](https://www.npmjs.com/package/korean-pccc) — 개인통관고유부호, 개인통관고유부호 조회 | - |
| 유효성 검사 | [`korean-email-validator`](https://www.npmjs.com/package/korean-email-validator) — 이메일 유효성 검사, 이메일 위험도 일괄 검사<br>[`korean-phone-validator`](https://www.npmjs.com/package/korean-phone-validator) — 전화번호 유효성 검사, 스팸/광고/범죄 전화번호 조회 | - |
| 자격·진위확인 | [`korean-qualification-verify`](https://www.npmjs.com/package/korean-qualification-verify) — 자격 확인서 진위확인 조회 | - |
| 개인 검증·채용 | [`korean-verification-packages`](https://www.npmjs.com/package/korean-verification-packages) — 운전직 채용 패키지 조회, 경력 검증 패키지 조회 | - |

</details>

<details>
<summary><b>사업자·기업·입찰 (104개)</b></summary>

| 분류 | 기능별 패키지 (npm·GitHub) | 패키지 없이 `apick-api`·`apick-mcp`·REST API 로 쓰는 상품 |
| --- | --- | --- |
| 입찰·조달 | [`korean-bid-notice`](https://www.npmjs.com/package/korean-bid-notice) — 입찰 기회 분석, 낙찰 경쟁 분석<br>[`korean-debarred-company`](https://www.npmjs.com/package/korean-debarred-company) — 부정당제재 업체 조회 | - |
| 기업·공시 | [`korean-corp-disclosure`](https://www.npmjs.com/package/korean-corp-disclosure) — 공시 이벤트 분석, 기업 스냅샷, 재무 건전성 분석<br>[`korean-corp-finance`](https://www.npmjs.com/package/korean-corp-finance) — 기업 재무정보 | 재무 추이 분석 · 주주·임원·자사주 현황 · 기업 종합 리포트 |
| 부동산 | [`korean-real-estate-trade`](https://www.npmjs.com/package/korean-real-estate-trade) — 매매 시장 분석, 전월세 시장 분석<br>[`korean-public-price`](https://www.npmjs.com/package/korean-public-price) — 공시가격 추이 분석, 상가·오피스텔 기준시가<br>[`korean-land-analysis`](https://www.npmjs.com/package/korean-land-analysis) — 토지 종합 분석, 주소·필지 입지 분석<br>[`korean-building-register`](https://www.npmjs.com/package/korean-building-register) — 건축물대장 조회, 건축물대장 등본 발급 접수<br>[`korean-tax-verify`](https://www.npmjs.com/package/korean-tax-verify) — 등기·증명서 발급확인, 국세 증명서 원본 확인<br>[`korean-court-auction`](https://www.npmjs.com/package/korean-court-auction) — 법원 경매 사건 조회, 법원 경매 목록 검색, 법원 경매 물건 사진, 법원 경매 신규·변경 피드<br>[`korean-court-auction-analysis`](https://www.npmjs.com/package/korean-court-auction-analysis) — 법원 경매 주소 역조회, 법원 경매 예상 낙찰가, 법원 경매 지역·용도 통계, 법원 경매 시세 비교, 법원 경매 권리관계 요약, 법원 경매 종합 보고서<br>[`korean-court-auction-docs`](https://www.npmjs.com/package/korean-court-auction-docs) — 법원 경매 문서<br>[`korean-building-register-issue`](https://www.npmjs.com/package/korean-building-register-issue) — 건축물대장 초본 발급 접수<br>[`korean-land-register`](https://www.npmjs.com/package/korean-land-register) — 토지(임야)대장 등본 발급 접수<br>[`korean-realestate-registry`](https://www.npmjs.com/package/korean-realestate-registry) — 부동산 등기 검색, 부동산 등기 열람·발급<br>[`korean-corp-registry`](https://www.npmjs.com/package/korean-corp-registry) — 법인 등기 검색, 법인 등기 열람·발급<br>[`korean-registry-watch`](https://www.npmjs.com/package/korean-registry-watch) — 등기 변동 모니터링<br>**[`korean-realestate-report`](https://www.npmjs.com/package/korean-realestate-report) (이 패키지)** — 부동산종합보고서 | 법원 경매 AI 분석 · 법원 경매 입찰가 계산 · 법원 경매 대량 일괄 분석 · 법원 경매 고객 브리핑 · 법원 경매 조건 맞춤 추천 · 법원 경매 물건 비교 분석 · 법원 경매 수익형 투자·대출 분석 · 법원 경매 시장 리포트 · 법원 경매 감정평가서 · 경매 물건 권리분석(등기 직접 입력) · 경매 물건 토탈 권리분석(등기 발급 포함) · 등기부등본 AI 권리분석 · 부동산 등기 열람 + AI 권리분석 · 등기부등본 위험 분석 · 전세·임대차 안전 점검 · 건물 용도 확인(주거용·근생 여부) · 등기부 현재 소유자 일치 확인 · 근저당·전세권 잔존 확인(금액 합계) · 압류·가압류·경매 잔존 확인 · 전세 계약 전 등기부 점검 묶음 · 신탁 등기 여부 확인 · 공유(지분) 소유 여부 확인 · 건물 노후 여부 확인(사용승인 경과 연수) · 매매 계약 전 등기부 점검 묶음 |
| 정보 조회 | [`korean-real-estate-trade`](https://www.npmjs.com/package/korean-real-estate-trade) — 부동산 실거래가 조회 | - |
| 사업자 | [`korean-biz-detail`](https://www.npmjs.com/package/korean-biz-detail) — 사업자 정보 조회<br>[`korean-biz-search`](https://www.npmjs.com/package/korean-biz-search) — 사업자 통합 검색<br>[`korean-business-leads`](https://www.npmjs.com/package/korean-business-leads) — 마케팅 채널 사업자 검색, 휴대폰 번호 보유 사업자 검색, 이메일 보유 사업자 검색<br>[`korean-online-seller-search`](https://www.npmjs.com/package/korean-online-seller-search) — 온라인 셀러·쇼핑몰 사업자 검색<br>[`korean-new-closed-business`](https://www.npmjs.com/package/korean-new-closed-business) — 신설 사업자·법인 검색, 휴·폐업 변동 사업자 검색<br>[`korean-industry-business-search`](https://www.npmjs.com/package/korean-industry-business-search) — 외식·요식업 사업자 검색, 카페·디저트 사업자 검색, 병원·약국·의료기관 검색, 뷰티·미용·헬스 사업자 검색, 교육·학원·교습소 검색, 전국 등록공장·제조업 검색, IT·소프트웨어·스타트업 검색, 건설·건축·인테리어 사업자 검색, 부동산·공인중개사 검색<br>[`korean-business-by-area`](https://www.npmjs.com/package/korean-business-by-area) — 지역별 사업자 검색, 위치 반경 기반 사업자 검색, 근로자수·기업 규모별 검색<br>[`korean-business-search-pro`](https://www.npmjs.com/package/korean-business-search-pro) — 기업 재무·상장사 검색, 벤처기업·투자유치 기업 검색, 공공 입찰 참여 기업 검색, 사업자 통계·시장 분석 API<br>[`korean-venture-check`](https://www.npmjs.com/package/korean-venture-check) — 벤처기업 정보조회<br>[`korean-ecommerce-registration`](https://www.npmjs.com/package/korean-ecommerce-registration) — 통신판매업 신고 조회 | B2B 영업 리드 패키지 API · 기업 종합 분석 패키지 API · 상권·지역 분석 패키지 API · 거래처 컴플라이언스 리포트 · 부정당 제재 여부 확인(예/아니오) · 사업자 정상 영업 확인(예/아니오) · 사업자 대표자 일치 확인(예/아니오) · 거래처 온보딩 점검 묶음(영업·대표자·제재) |
| 라이선스 정보 | - | 라이선스 정보 조회 |
| 기업·B2B | [`korean-verification-packages`](https://www.npmjs.com/package/korean-verification-packages) — 폐업 정리 패키지 조회 | - |
| 부동산·자동차 | - | 학교 기본정보·위치 조회 · 상권 업종 분석 · 경매 수익성 분석 · 지역 부동산 뉴스 |

</details>

<details>
<summary><b>차량 (27개)</b></summary>

| 분류 | 기능별 패키지 (npm·GitHub) | 패키지 없이 `apick-api`·`apick-mcp`·REST API 로 쓰는 상품 |
| --- | --- | --- |
| 자동차 | [`korean-car-flooding-check`](https://www.npmjs.com/package/korean-car-flooding-check) — 차량 침수차 여부 조회, 차량 폐차사고처리 여부 조회<br>[`korean-vehicle-data`](https://www.npmjs.com/package/korean-vehicle-data) — 차종별 차량정보 조회, 차량목록 조회, 배출가스 인증정보 조회, 차량 부품정보 조회, 차량 부품 품번 조회<br>[`korean-vehicle-history`](https://www.npmjs.com/package/korean-vehicle-history) — 자동차등록원부 발급 접수, 차량 통합이력 조회<br>[`korean-driver-license-check`](https://www.npmjs.com/package/korean-driver-license-check) — 운전경력증명서 조회, 대여 자격 확인 패키지 조회, 교통사고 처리 패키지 조회<br>[`korean-vehicle-recall`](https://www.npmjs.com/package/korean-vehicle-recall) — 자동차 리콜 여부<br>[`korean-hipass-unpaid`](https://www.npmjs.com/package/korean-hipass-unpaid) — 하이패스 미납 여부<br>[`korean-vehicle-tax-calc`](https://www.npmjs.com/package/korean-vehicle-tax-calc) — 자동차세 계산 | 차량 차대번호 해석 · 차량 정비 소모품 키트 · 차량 부품 적용성 확인 · 운전면허 벌점 조회 · 무인단속내역 조회 · 차량 소유자 확인 발급 접수 · 운전면허 유효 확인 조회 · 침수 이력 확인(예/아니오) · 리콜·무상점검 대상 확인(예/아니오) · 중고차 매입 점검 묶음(침수·리콜) |
| 부동산·자동차 | - | 중고차 시세 · 차종별 시세 추이 |

</details>

<details>
<summary><b>문서·서식·변환 (63개)</b></summary>

| 분류 | 기능별 패키지 (npm·GitHub) | 패키지 없이 `apick-api`·`apick-mcp`·REST API 로 쓰는 상품 |
| --- | --- | --- |
| 진위 확인 | [`korean-id-masking`](https://www.npmjs.com/package/korean-id-masking) — 개인정보 마스킹(주민등록번호), 외국인등록증 개인정보 마스킹, 여권 개인정보 마스킹, 주민등록증 개인정보 마스킹, 운전면허증 개인정보 마스킹 | - |
| OCR | [`korean-ocr`](https://www.npmjs.com/package/korean-ocr) — 이미지 텍스트 추출(OCR)<br>[`korean-card-ocr`](https://www.npmjs.com/package/korean-card-ocr) — 사업자 서류 판독(OCR), 결제카드 판독(OCR)<br>[`korean-id-ocr`](https://www.npmjs.com/package/korean-id-ocr) — 주민등록증 텍스트 추출(OCR), 운전면허증 텍스트 추출(OCR)<br>[`korean-passport-ocr`](https://www.npmjs.com/package/korean-passport-ocr) — 여권 텍스트 추출(OCR)<br>[`korean-resident-register-ocr`](https://www.npmjs.com/package/korean-resident-register-ocr) — 주민등록등본 텍스트 추출(OCR)<br>[`korean-foreigner-id-ocr`](https://www.npmjs.com/package/korean-foreigner-id-ocr) — 외국인등록증 텍스트 추출(OCR) | - |
| 파일 변환 | [`korean-face-compare`](https://www.npmjs.com/package/korean-face-compare) — 얼굴 모자이크 처리<br>[`korean-pdf-tools`](https://www.npmjs.com/package/korean-pdf-tools) — PDF 파일 DOCX 변환, PDF 파일 이미지 변환, PDF 파일 합치기, HTML PDF 변환, DOCX 파일을 PDF 파일로 변환<br>[`korean-excel-converter`](https://www.npmjs.com/package/korean-excel-converter) — JSON 데이터 EXCEL 파일 변환, base64 이미지 변환 | - |
| 파일 추출 | [`korean-image-moderation`](https://www.npmjs.com/package/korean-image-moderation) — 선정적인 컨텐츠(NSFW) 탐지, 이미지 유사도 비교<br>[`korean-video-tools`](https://www.npmjs.com/package/korean-video-tools) — 동영상 MP3 추출, 동영상 미리보기 이미지 추출, 워드클라우드 생성 | - |
| 워터마크 | [`korean-watermark`](https://www.npmjs.com/package/korean-watermark) — 비가시성 워터마크 삽입, 비가시성 워터마크 조회, PDF 워터마크 삽입, Image 워터마크 삽입 | - |
| 물체 인식 AI | [`korean-face-compare`](https://www.npmjs.com/package/korean-face-compare) — 이미지 얼굴 인식, 얼굴 유사도 비교<br>[`korean-ekyc`](https://www.npmjs.com/package/korean-ekyc) — eKYC 본인확인 | eKYC 촬영 세션 · eKYC 촬영 서명 |
| 문서 | [`korean-form-document`](https://www.npmjs.com/package/korean-form-document) — 서식 자동작성, 서식 AI 채우기 | 문서 만들기 · 내 문서 목록 · 내 문서 열기 · 문서 수정 · 문서 삭제 · AI 문서 작성 · 문서 다운로드 견적 · 문서 DOCX 다운로드 · 문서 AI 이용 기준 · 서식·판본 불러오기 · 핵심 문서 작성 기준 · 문서 작성 보조 · 문서 검토 · 문서 첨부 목록 · 문서 첨부 추가 · 문서 첨부 삭제 · 문서·첨부 ZIP 다운로드 · 문서 PDF 다운로드 · 문서 작성 단계 견적 · 대화 문서 작성 시작 · 문서 작성 상태 · 문서 작성 추가 답변 · 문서 초안 저장 · 문서 작성 취소 · 문서 자료·규칙 검증 · 문서 완성본 확정 |

</details>

<details>
<summary><b>생활·행정·세금·보험 증명서 (109개)</b></summary>

| 분류 | 기능별 패키지 (npm·GitHub) | 패키지 없이 `apick-api`·`apick-mcp`·REST API 로 쓰는 상품 |
| --- | --- | --- |
| 금융 | [`korean-crypto-market`](https://www.npmjs.com/package/korean-crypto-market) — 암호화폐 통합 시세·김치프리미엄<br>[`korean-exchange-rate`](https://www.npmjs.com/package/korean-exchange-rate) — 환율 조회(월평균·연평균·일별) | - |
| 사회보험 | [`korean-employment-cert`](https://www.npmjs.com/package/korean-employment-cert) — 재직·보험료 확인 조회<br>[`korean-pension-history`](https://www.npmjs.com/package/korean-pension-history) — 국민연금 가입내역 조회, 국민연금 경력 이력 조회, 국민연금 연금산정용 가입내역 확인서 조회, 국민연금 일시금 지급내역 조회, 국민연금 개인회생 신청용 확인서 조회, 국민연금 연금소득 원천징수영수증 조회, 국민연금 수급증명서 재 조회<br>[`korean-pension-cert`](https://www.npmjs.com/package/korean-pension-cert) — 국민연금 소득공제용 납부확인서 조회, 국민연금 가입자 가입증명 조회, 국민연금 가입자증명서 조회, 국민연금보험료 납부확인서 조회, 국민연금보험료 미납증명 조회, 국민연금 통합 조회<br>[`korean-insurance-premium-cert`](https://www.npmjs.com/package/korean-insurance-premium-cert) — 국가 건강검진 결과 조회, 사업장 4대 사회보험료 조회, 건강·연금보험료 납부 현황 조회, 건강보험 통합조회· 조회<br>[`korean-pension-certificates`](https://www.npmjs.com/package/korean-pension-certificates) — 국민연금 증명서 통합 조회, 개인회생 국민연금 증빙 통합 조회 | - |
| 국세 | [`korean-personal-tax-records`](https://www.npmjs.com/package/korean-personal-tax-records) — 금융소득(이자·배당) 조회, 소득자료 확인 조회, 국세 신고내역 조회, 지급명세서 제출내역 조회, 근로소득지급명세서 조회, 국세 신고서 원본 PDF 조회, 소득 통합 조회, 국세 신고·납부 통합 조회<br>[`korean-cash-receipt`](https://www.npmjs.com/package/korean-cash-receipt) — 현금영수증 소득공제 내역 조회, 현금영수증 조회, 현금영수증 취소 조회, 현금영수증 정정 조회, 현금영수증 발급내역 조회<br>[`korean-income-cert`](https://www.npmjs.com/package/korean-income-cert) — 일용·간이·용역 소득내역 조회<br>[`korean-tax-cert`](https://www.npmjs.com/package/korean-tax-cert) — 국세 납부·환급·체납 조회<br>[`korean-business-sales-purchase`](https://www.npmjs.com/package/korean-business-sales-purchase) — 가맹점 매출내역 누계 조회, 사업자 매입내역 누계 조회, 소비자 사용내역 누계 조회, 사업자 매출 조회, 사업자 매입 조회, 사업자 증빙서류 통합 조회<br>[`korean-tax-clearance-cert`](https://www.npmjs.com/package/korean-tax-clearance-cert) — 소득금액증명 조회, 부가가치세 과세표준증명 조회, 표준재무제표증명 조회, 납부내역증명(납세사실증명) 조회, 납세증명서 조회, 폐업사실증명 조회<br>[`korean-pension-certificates`](https://www.npmjs.com/package/korean-pension-certificates) — 연금보험료등 소득세액 공제확인서 조회<br>[`korean-biz-registration-cert`](https://www.npmjs.com/package/korean-biz-registration-cert) — 사업자등록증명 조회<br>[`korean-etax-invoice`](https://www.npmjs.com/package/korean-etax-invoice) — 전자세금계산서 매출내역 조회, 전자세금계산서 매입내역 조회, 전자세금계산서 매출 합계표 조회, 전자세금계산서 매입 합계표 조회, 전자세금계산서 매입·매출 통계 조회, 전자세금계산서 조회, 수정세금계산서 조회, 전자세금계산서 전송 상태 조회<br>[`korean-tax-invoice-partners`](https://www.npmjs.com/package/korean-tax-invoice-partners) — 전자세금계산서 거래처 목록 조회, 전자세금계산서 내품목 목록 조회 | 소득 증빙서류 통합 조회 · 개인 국세 통합 조회 · 사업자 국세 통합 조회 |
| 증명서 | [`korean-family-cert`](https://www.npmjs.com/package/korean-family-cert) — 기본증명서 조회, 가족관계증명서 조회, 혼인관계증명서 조회, 가족관계 증명서 통합 조회<br>[`korean-insurance-premium-cert`](https://www.npmjs.com/package/korean-insurance-premium-cert) — 건강보험료 납부확인서 조회 | 기본증명서 상세 조회 · 가족관계증명서 상세 조회 · 혼인관계증명서 상세 조회 · 입양관계증명서 조회 · 입양관계증명서 상세 조회 · 친양자입양관계증명서 조회 · 친양자입양관계증명서 상세 조회 |
| 운전면허·범칙금 | [`korean-driver-license-check`](https://www.npmjs.com/package/korean-driver-license-check) — 운전면허 조회, 기납 과태료·범칙금 조회, 7년 무사고 조회, 운전·차량 행정 통합 조회 | 운전면허 보유·상태 조회 · 운전면허 정지기간 조회 · 운전면허 결격기간 조회 · 국제운전면허 발급 조회 · 교통 미납과태료 조회 · 교통 기납과태료 조회 · 교통 미납범칙금 조회 · 교통 기납범칙금 조회 · 교통법규 위반 사실확인 요청 조회 · 교통사고 사실확인원 대상 조회 · 교통민원 통합 조회 |
| 지방세 | [`korean-life-records`](https://www.npmjs.com/package/korean-life-records) — 지방세 납부·환급 조회 | - |
| 주택금융 | [`korean-housing-finance`](https://www.npmjs.com/package/korean-housing-finance) — 주택담보대출 조회, 주택자금대출 보증료 미환급금 조회, 주택연금 보증잔액 조회, 주택금융 대출진행단계 조회, 모기지론 신청결과 조회, 주택금융 통합 조회 | - |
| 행정·과태료 | [`korean-life-records`](https://www.npmjs.com/package/korean-life-records) — 주정차 과태료 납부 대상 확인 조회, 국가기술자격증 진위확인 조회<br>[`korean-resident-registration`](https://www.npmjs.com/package/korean-resident-registration) — 주민등록표등본 조회, 주민등록표초본 조회 | - |
| 전력요금 | [`korean-life-records`](https://www.npmjs.com/package/korean-life-records) — 전기요금 납부내역 조회 | - |
| 세금 | [`korean-tax-clearance-cert`](https://www.npmjs.com/package/korean-tax-clearance-cert) — 지방세 납세증명서 조회 | - |
| 출입국 | [`korean-life-records`](https://www.npmjs.com/package/korean-life-records) — 출입국에 관한 사실증명 조회 | - |
| 민원서류 | - | 민원서류 통합 조회 |
| 금융·대출·보험·세무 | [`korean-verification-packages`](https://www.npmjs.com/package/korean-verification-packages) — 연말정산·종소세 패키지 조회, 개인회생·파산 신청 패키지 조회, 사업자 대출·정책자금 패키지 조회 | - |

</details>

<details>
<summary><b>AI·LLM·생성 (19개)</b></summary>

| 분류 | 기능별 패키지 (npm·GitHub) | 패키지 없이 `apick-api`·`apick-mcp`·REST API 로 쓰는 상품 |
| --- | --- | --- |
| 파일 변환 | [`korean-stt`](https://www.npmjs.com/package/korean-stt) — 오디오 텍스트 변환(STT)<br>[`korean-voice-change`](https://www.npmjs.com/package/korean-voice-change) — 음성 변조 | - |
| AI | [`korean-llm-chat`](https://www.npmjs.com/package/korean-llm-chat) — LLM 모델 카탈로그·가격·컨텍스트, LLM 채팅 API 레퍼런스<br>[`korean-chat-session`](https://www.npmjs.com/package/korean-chat-session) — LLM 대화 세션 관리 API<br>[`korean-text-summary`](https://www.npmjs.com/package/korean-text-summary) — 텍스트 요약 AI, 텍스트 다듬기 AI<br>[`korean-text-normalize`](https://www.npmjs.com/package/korean-text-normalize) — 한글 표기 정규화 AI | LLM 단발 호출 가이드 · LLM 멀티챗 가이드 · LLM 챗봇 구축 가이드 · AI 에이전트(비서) 구축 가이드 · DeepSeek Flash·Pro 대화 API |
| AI•LLM | [`korean-ai-narration`](https://www.npmjs.com/package/korean-ai-narration) — 한국어 AI 내레이션 TTS<br>[`korean-image-ai`](https://www.npmjs.com/package/korean-image-ai) — 에이픽 이미지 AI<br>[`korean-ai-video`](https://www.npmjs.com/package/korean-ai-video) — Seedance 영상 생성 AI, Veo 영상 생성 AI, Kling 영상 생성 AI | Gemini Omni 영상 생성 AI |

</details>

<details>
<summary><b>업무 유틸리티 (37개)</b></summary>

| 분류 | 기능별 패키지 (npm·GitHub) | 패키지 없이 `apick-api`·`apick-mcp`·REST API 로 쓰는 상품 |
| --- | --- | --- |
| 배송 | [`korean-parcel-tracking`](https://www.npmjs.com/package/korean-parcel-tracking) — 택배 배송조회<br>[`korean-parcel-auto-tracking`](https://www.npmjs.com/package/korean-parcel-auto-tracking) — 택배 배송조회(자동) | - |
| 도메인·IP 정보 조회 | [`korean-domain-whois`](https://www.npmjs.com/package/korean-domain-whois) — 도메인으로 IP 조회, IP로 도메인 조회, IP 변경 이력 조회, WHOIS 조회<br>[`korean-geocode`](https://www.npmjs.com/package/korean-geocode) — 도메인/IP 위치 조회<br>[`korean-ip-intel`](https://www.npmjs.com/package/korean-ip-intel) — IP 평판 통합 조회 | - |
| 사이트 정보 | [`korean-url-screenshot`](https://www.npmjs.com/package/korean-url-screenshot) — URL HTML 추출, URL 화면캡처<br>[`korean-url-to-markdown`](https://www.npmjs.com/package/korean-url-to-markdown) — URL을 Markdown·JSON으로 변환<br>[`korean-url-tools`](https://www.npmjs.com/package/korean-url-tools) — 웹페이지 캡처+텍스트 좌표, URL 유사도 비교 | - |
| 기타 | [`korean-holiday`](https://www.npmjs.com/package/korean-holiday) — 공휴일 조회<br>[`korean-address-search`](https://www.npmjs.com/package/korean-address-search) — 도로명주소 조회 | - |
| 공간정보 | [`korean-address-tools`](https://www.npmjs.com/package/korean-address-tools) — 주소 표준화·코드 변환, 주소 검색·정규화, 행정구역 코드 조회, 주소 동일성 판정, 주소 품질 진단, 주소 자동완성, 주소록 중복·권역 정비<br>[`korean-geocode-batch`](https://www.npmjs.com/package/korean-geocode-batch) — 대량 주소 좌표 변환, 좌표→주소·행정구역, 장소 검색·거리 정렬<br>[`korean-geo-measure`](https://www.npmjs.com/package/korean-geo-measure) — 좌표 거리·면적 측량, GeoJSON 면적·포함 분석, 행정구역 경계·면적 분석<br>[`korean-location-score`](https://www.npmjs.com/package/korean-location-score) — 주변 생활시설 분석, 입지 종합 점수 | - |
| 정보 조회 | [`korean-insurance-premium-cert`](https://www.npmjs.com/package/korean-insurance-premium-cert) — 고용·산재보험 사업장 부과내역 조회, 중소기업사업주 기준보수이력 조회<br>[`korean-life-records`](https://www.npmjs.com/package/korean-life-records) — 여권 발급 상태 조회, 여권 발급 이력 조회, 병적증명서 조회 | 광주 상수도요금 전자고지 신청 결과 조회 · 조회 API 공통 가이드 |

</details>

<details>
<summary><b>웹·검색·SNS (50개)</b></summary>

| 분류 | 기능별 패키지 (npm·GitHub) | 패키지 없이 `apick-api`·`apick-mcp`·REST API 로 쓰는 상품 |
| --- | --- | --- |
| 커머스 | [`korean-app-reviews`](https://www.npmjs.com/package/korean-app-reviews) — 앱 리뷰 조회<br>[`korean-amazon-product`](https://www.npmjs.com/package/korean-amazon-product) — 아마존 상품 정보 조회<br>[`korean-commerce-watch`](https://www.npmjs.com/package/korean-commerce-watch) — 가격 변동 감지, 네이버 검색 순위 | 쿠팡 상품 조회 · 네이버 브랜드스토어 상품 조회 |
| SNS 조회 | [`korean-youtube-account`](https://www.npmjs.com/package/korean-youtube-account) — 유튜브 계정 정보 조회<br>[`korean-youtube-data`](https://www.npmjs.com/package/korean-youtube-data) — 유튜브 검색, 유튜브 재생목록 조회, 유튜브 채널 조회, 유튜브 해시태그 영상 조회, 유튜브 댓글 조회, 유튜브 영상 정보 조회, 유튜브 썸네일 다운로드, 유튜브 자막 목록 조회, 유튜브 자막 다운로드<br>[`korean-instagram-profile`](https://www.npmjs.com/package/korean-instagram-profile) — 인스타그램 프로필 조회, 인스타그램 게시물·릴스 조회<br>[`korean-x-profile`](https://www.npmjs.com/package/korean-x-profile) — X 프로필 조회, X 게시물 조회<br>[`korean-linkedin-company`](https://www.npmjs.com/package/korean-linkedin-company) — 링크드인 회사 조회, 링크드인 채용공고 조회 | 틱톡 프로필 조회 · 링크드인 프로필 조회 |
| 구글 검색 | [`korean-google-search`](https://www.npmjs.com/package/korean-google-search) — 구글 키워드 검색<br>[`korean-google-media-search`](https://www.npmjs.com/package/korean-google-media-search) — 구글 이미지 검색(키워드로 검색), 구글 뉴스 검색, 구글 쇼핑 검색, 구글 지도 장소 검색, 구글 검색 순위 확인<br>[`korean-reverse-image-search`](https://www.npmjs.com/package/korean-reverse-image-search) — 구글 렌즈 검색(이미지로 검색) | - |
| 사이트 정보 | - | 웹페이지 본문 추출(Markdown·JSON) · URL 리더(Jina 호환) · 사이트 URL 지도 · 페이지 링크 추출 · 페이지 메타데이터 · 사이트맵 URL 목록 · PDF 텍스트 추출 · 페이지 변경 감지 · 구조화 데이터 추출 · 사이트 내 검색 · 한국형 웹 검색 · 사이트 전체 페이지 탐색 · 여러 URL 한 번에 · llms.txt 생성 · 딥 리서치(근거 링크 포함 종합 답변) |
| B2B 리드 | - | 채용공고 검색 · 채용 증가 신호 · 정부 지원사업 공고 · 기업 뉴스 조회 |

</details>

## 자주 묻는 질문 / FAQ

**어떻게 동작하나요?**

`createRealEstateReport` 로 법정동코드와 지번을 보내 작업을 접수하면 job_id 를 받습니다. `waitForRealEstateReport` 가 작업이 끝날 때까지 기다린 뒤 결과를 돌려주고, `downloadRealEstateReportPdf` 로 PDF 를 받습니다.

**How does it work?**

Submit a job with `createRealEstateReport` by sending the legal-district code and lot number, and you receive a job_id. `waitForRealEstateReport` waits until the job finishes and returns the result, and `downloadRealEstateReportPdf` downloads the PDF.

**어떤 지역을 지원하나요?**

일부 시·도만 지원합니다. 지원하지 않는 지역은 접수 단계에서 거절되며 요금이 차감되지 않습니다. 지원 지역은 개발가이드를 확인하세요.

**Which regions are supported?**

Only some provinces and cities are supported. Unsupported regions are rejected at submission and are not charged. Check the developer guide for the supported regions.

**요금은 어떻게 정해지나요?**

접수 때 요금이 예약되고, 보고서가 완성되면 확정 차감됩니다. 실패하거나 처리되지 못한 작업은 전액 환불됩니다. 자세한 내용은 개발가이드를 참고하세요.

**How is the price determined?**

The fee is reserved at submission and charged in full once the report is completed. Failed or unprocessed jobs are fully refunded. See the developer guide for details.

**오류 응답은 요금이 차감되나요?**

아니요. 오류 응답은 요금이 차감되지 않고, 정상 처리된 요청에만 포인트가 차감됩니다.

**Are error responses charged?**

No. Error responses are not charged; points are deducted only for successfully processed requests.

**먼저 요금 없이 연동을 확인할 수 있나요?**

`{ test: true }` 옵션을 주면 요금이 차감되지 않는 고정 응답으로 요청·응답 형식을 확인할 수 있습니다.

**Can I check the integration first without being charged?**

With the `{ test: true }` option, you can check the request and response format using a fixed response that is not charged.

## 함께 쓰는 라이브러리 / Related packages

| 패키지 Package | npm | GitHub |
| --- | --- | --- |
| korean-realestate-registry | [npm](https://www.npmjs.com/package/korean-realestate-registry) | [GitHub](https://github.com/lead788/korean-realestate-registry) |
| korean-building-register | [npm](https://www.npmjs.com/package/korean-building-register) | [GitHub](https://github.com/lead788/korean-building-register) |

## 링크 / Links

- [개발가이드 Developer guide](https://apick.app/dev_guide/realestate_report?utm_source=github&utm_medium=lib&utm_campaign=korean-realestate-report)
- [에이픽 APICK](https://apick.app/?utm_source=github&utm_medium=lib&utm_campaign=korean-realestate-report)
- 통합 SDK(모든 상품) / Unified SDK: [`apick-api`](https://www.npmjs.com/package/apick-api) · [GitHub](https://github.com/lead788/apick-api)
- AI 도구(MCP, 모든 상품) / MCP tools: [`apick-mcp`](https://www.npmjs.com/package/apick-mcp) · [GitHub](https://github.com/lead788/apick-mcp)
- 기능별 패키지 전체 모음 / All feature packages: [awesome-korean-api](https://github.com/lead788/awesome-korean-api)

## 라이선스 / License

MIT

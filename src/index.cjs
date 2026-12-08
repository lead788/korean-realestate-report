'use strict';

const { ApickError, request, pollUntilDone } = require('./client.cjs');

const OPS = {
	createRealEstateReport: { path: "/rest/realestate_report_jobs", method: "POST" },
	getRealEstateReport: { path: "/rest/realestate_report_jobs/status", method: "POST" },
	downloadRealEstateReportPdf: { path: "/rest/realestate_report_jobs/pdf", method: "POST" },
};

/** 부동산종합보고서 생성 접수 */
function createRealEstateReport(input, options) {
	return request(OPS.createRealEstateReport, input, options);
}

/** 보고서 작업 상태 조회 */
function getRealEstateReport(input, options) {
	return request(OPS.getRealEstateReport, input, options);
}

/** 완성된 보고서 PDF 내려받기 */
function downloadRealEstateReportPdf(input, options) {
	return request(OPS.downloadRealEstateReportPdf, input, options);
}

/** 접수한 작업이 끝날 때까지 기다린 뒤 결과를 돌려줍니다. */
function waitForRealEstateReport(id, options) {
	const opts = options || {};
	return pollUntilDone(function () {
		return getRealEstateReport({ job_id: id }, opts);
	}, opts);
}

function createClient(defaults) {
	const base = defaults || {};
	function bind(fn) { return function (input, options) { return fn(input, Object.assign({}, base, options)); }; }
	return {
		createRealEstateReport: bind(createRealEstateReport),
		getRealEstateReport: bind(getRealEstateReport),
		downloadRealEstateReportPdf: bind(downloadRealEstateReportPdf),
		waitForRealEstateReport: function (id, options) { return waitForRealEstateReport(id, Object.assign({}, base, options)); },
	};
}

module.exports = createRealEstateReport;
module.exports.default = createRealEstateReport;
Object.assign(module.exports, { createRealEstateReport, getRealEstateReport, downloadRealEstateReportPdf, waitForRealEstateReport, createClient, ApickError });

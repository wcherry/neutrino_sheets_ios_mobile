// Generated from web/apps/web/src/app/(apps)/sheets/editor by web/scripts/build-formula-engine.mjs.
// Do not edit: change the source, then build it again.

function __flat(list, f) {
    var out = [];
    for (var i = 0; i < list.length; i++) {
        var item = f ? f(list[i], i, list) : list[i];
        if (Array.isArray(item)) for (var j = 0; j < item.length; j++) out.push(item[j]);
        else out.push(item);
    }
    return out;
}
if (!Array.prototype.flatMap) Object.defineProperty(Array.prototype, 'flatMap', { value: function (f) { return __flat(this, f); } });
if (!Array.prototype.flat) Object.defineProperty(Array.prototype, 'flat', { value: function () { return __flat(this); } });
if (!String.prototype.matchAll) Object.defineProperty(String.prototype, 'matchAll', { value: function (pattern) {
    var found = [], match; pattern.lastIndex = 0;
    while ((match = pattern.exec(this))) found.push(match);
    return found; } });
var __assign = (this && this.__assign) || function () {
    __assign = Object.assign || function(t) {
        for (var s, i = 1, n = arguments.length; i < n; i++) {
            s = arguments[i];
            for (var p in s) if (Object.prototype.hasOwnProperty.call(s, p))
                t[p] = s[p];
        }
        return t;
    };
    return __assign.apply(this, arguments);
};
var __generator = (this && this.__generator) || function (thisArg, body) {
    var _ = { label: 0, sent: function() { if (t[0] & 1) throw t[1]; return t[1]; }, trys: [], ops: [] }, f, y, t, g = Object.create((typeof Iterator === "function" ? Iterator : Object).prototype);
    return g.next = verb(0), g["throw"] = verb(1), g["return"] = verb(2), typeof Symbol === "function" && (g[Symbol.iterator] = function() { return this; }), g;
    function verb(n) { return function (v) { return step([n, v]); }; }
    function step(op) {
        if (f) throw new TypeError("Generator is already executing.");
        while (g && (g = 0, op[0] && (_ = 0)), _) try {
            if (f = 1, y && (t = op[0] & 2 ? y["return"] : op[0] ? y["throw"] || ((t = y["return"]) && t.call(y), 0) : y.next) && !(t = t.call(y, op[1])).done) return t;
            if (y = 0, t) op = [op[0] & 2, t.value];
            switch (op[0]) {
                case 0: case 1: t = op; break;
                case 4: _.label++; return { value: op[1], done: false };
                case 5: _.label++; y = op[1]; op = [0]; continue;
                case 7: op = _.ops.pop(); _.trys.pop(); continue;
                default:
                    if (!(t = _.trys, t = t.length > 0 && t[t.length - 1]) && (op[0] === 6 || op[0] === 2)) { _ = 0; continue; }
                    if (op[0] === 3 && (!t || (op[1] > t[0] && op[1] < t[3]))) { _.label = op[1]; break; }
                    if (op[0] === 6 && _.label < t[1]) { _.label = t[1]; t = op; break; }
                    if (t && _.label < t[2]) { _.label = t[2]; _.ops.push(op); break; }
                    if (t[2]) _.ops.pop();
                    _.trys.pop(); continue;
            }
            op = body.call(thisArg, _);
        } catch (e) { op = [6, e]; y = 0; } finally { f = t = 0; }
        if (op[0] & 5) throw op[1]; return { value: op[0] ? op[1] : void 0, done: true };
    }
};
var __values = (this && this.__values) || function(o) {
    var s = typeof Symbol === "function" && Symbol.iterator, m = s && o[s], i = 0;
    if (m) return m.call(o);
    if (o && typeof o.length === "number") return {
        next: function () {
            if (o && i >= o.length) o = void 0;
            return { value: o && o[i++], done: !o };
        }
    };
    throw new TypeError(s ? "Object is not iterable." : "Symbol.iterator is not defined.");
};
var __read = (this && this.__read) || function (o, n) {
    var m = typeof Symbol === "function" && o[Symbol.iterator];
    if (!m) return o;
    var i = m.call(o), r, ar = [], e;
    try {
        while ((n === void 0 || n-- > 0) && !(r = i.next()).done) ar.push(r.value);
    }
    catch (error) { e = { error: error }; }
    finally {
        try {
            if (r && !r.done && (m = i["return"])) m.call(i);
        }
        finally { if (e) throw e.error; }
    }
    return ar;
};
var __spreadArray = (this && this.__spreadArray) || function (to, from, pack) {
    if (pack || arguments.length === 2) for (var i = 0, l = from.length, ar; i < l; i++) {
        if (ar || !(i in from)) {
            if (!ar) ar = Array.prototype.slice.call(from, 0, i);
            ar[i] = from[i];
        }
    }
    return to.concat(ar || Array.prototype.slice.call(from));
};
var NeutrinoFormulas = (function () {
    var __defProp = Object.defineProperty;
    var __getOwnPropDesc = Object.getOwnPropertyDescriptor;
    var __getOwnPropNames = Object.getOwnPropertyNames;
    var __hasOwnProp = Object.prototype.hasOwnProperty;
    var __defNormalProp = function (obj, key, value) { return key in obj ? __defProp(obj, key, { enumerable: true, configurable: true, writable: true, value: value }) : obj[key] = value; };
    var __export = function (target, all) {
        for (var name in all)
            __defProp(target, name, { get: all[name], enumerable: true });
    };
    var __copyProps = function (to, from, except, desc) {
        var e_1, _0;
        if (from && typeof from === "object" || typeof from === "function") {
            var _loop_1 = function (key) {
                if (!__hasOwnProp.call(to, key) && key !== except)
                    __defProp(to, key, { get: function () { return from[key]; }, enumerable: !(desc = __getOwnPropDesc(from, key)) || desc.enumerable });
            };
            try {
                for (var _1 = __values(__getOwnPropNames(from)), _2 = _1.next(); !_2.done; _2 = _1.next()) {
                    var key = _2.value;
                    _loop_1(key);
                }
            }
            catch (e_1_1) { e_1 = { error: e_1_1 }; }
            finally {
                try {
                    if (_2 && !_2.done && (_0 = _1.return)) _0.call(_1);
                }
                finally { if (e_1) throw e_1.error; }
            }
        }
        return to;
    };
    var __toCommonJS = function (mod) { return __copyProps(__defProp({}, "__esModule", { value: true }), mod); };
    var __publicField = function (obj, key, value) { return __defNormalProp(obj, typeof key !== "symbol" ? key + "" : key, value); };
    var phoneEngine_exports = {};
    __export(phoneEngine_exports, {
        edit: function () { return edit; },
        open: function () { return open; }
    });
    var measurePhaseSync = function (_, work) { return work(); };
    function numToAlpha(num) {
        var alpha = "";
        while (num > 0) {
            num--;
            alpha = String.fromCharCode(65 + num % 26) + alpha;
            num = Math.floor(num / 26);
        }
        return alpha;
    }
    function alphaToNum(alpha) {
        var num = 0;
        for (var i = 0; i < alpha.length; i++) {
            num = num * 26 + (alpha.charCodeAt(i) - 64);
        }
        return num;
    }
    function excelSerialToDate(serial) {
        var adjusted = serial > 60 ? serial - 1 : serial;
        return new Date(Date.UTC(1900, 0, 1) + (adjusted - 1) * 864e5);
    }
    function dateToExcelSerial(d) {
        var days = Math.round((d.getTime() - Date.UTC(1900, 0, 1)) / 864e5);
        var adjusted = days + 1;
        return adjusted > 59 ? adjusted + 1 : adjusted;
    }
    function parseTimeParts(value) {
        var _a;
        var m = value.trim().match(/^(\d{1,2}):(\d{2})(?::(\d{2}))?\s*([AaPp][Mm])?$/);
        if (!m)
            return null;
        var h = +m[1];
        var min = +m[2];
        var sec = m[3] ? +m[3] : 0;
        var meridiem = (_a = m[4]) == null ? void 0 : _a.toLowerCase();
        if (min > 59 || sec > 59)
            return null;
        if (meridiem) {
            if (h < 1 || h > 12)
                return null;
            h = meridiem === "am" ? h % 12 : h % 12 + 12;
        }
        else if (h > 23) {
            return null;
        }
        return { h: h, m: min, s: sec };
    }
    function timePartsToFraction(t) {
        return (t.h * 3600 + t.m * 60 + t.s) / 86400;
    }
    function dateStringToSerial(value) {
        var s = value.trim();
        var split = s.match(/^(.+?)[ T](\d{1,2}:\d{2}(?::\d{2})?(?:\s*[AaPp][Mm])?)$/);
        var datePart = s;
        var timePart = null;
        if (split) {
            datePart = split[1];
            timePart = split[2];
        }
        else {
            var timeOnly = parseTimeParts(s);
            if (timeOnly)
                return timePartsToFraction(timeOnly);
        }
        var y, mo, d;
        var iso = datePart.match(/^(\d{4})-(\d{1,2})-(\d{1,2})$/);
        var us = datePart.match(/^(\d{1,2})\/(\d{1,2})\/(\d{2,4})$/);
        if (iso) {
            y = +iso[1];
            mo = +iso[2];
            d = +iso[3];
        }
        else if (us) {
            mo = +us[1];
            d = +us[2];
            y = +us[3];
            if (y < 100)
                y += y < 50 ? 2e3 : 1900;
        }
        else {
            return null;
        }
        if (mo < 1 || mo > 12 || d < 1 || d > 31)
            return null;
        var date = new Date(Date.UTC(y, mo - 1, d));
        if (date.getUTCFullYear() !== y || date.getUTCMonth() !== mo - 1 || date.getUTCDate() !== d)
            return null;
        var serial = dateToExcelSerial(date);
        if (timePart) {
            var t = parseTimeParts(timePart);
            if (!t)
                return null;
            serial += timePartsToFraction(t);
        }
        return serial;
    }
    function parseCellDateValue(value) {
        var trimmed = value.trim();
        if (/^-?\d+(\.\d+)?$/.test(trimmed))
            return excelSerialToDate(parseFloat(trimmed));
        var serial = dateStringToSerial(trimmed);
        if (serial !== null)
            return excelSerialToDate(serial);
        var d = new Date(value);
        if (isNaN(d.getTime()) || trimmed.includes(":"))
            return d;
        return new Date(Date.UTC(d.getFullYear(), d.getMonth(), d.getDate()));
    }
    function groupedNumberValue(text) {
        var trimmed = text.trim();
        if (!/^[+-]?\d{1,3}(,\d{3})+(\.\d+)?$/.test(trimmed))
            return null;
        return trimmed.replace(/,/g, "").replace(/^\+/, "");
    }
    function expandRange(start, end) {
        var s = start.match(/^([A-Z]+)(\d+)$/);
        var e = end.match(/^([A-Z]+)(\d+)$/);
        if (!s || !e)
            return [];
        var _0 = __read([alphaToNum(s[1]), alphaToNum(e[1])].sort(function (a, b) { return a - b; }), 2), c1 = _0[0], c2 = _0[1];
        var _1 = __read([parseInt(s[2]), parseInt(e[2])].sort(function (a, b) { return a - b; }), 2), r1 = _1[0], r2 = _1[1];
        var cells = [];
        for (var c = c1; c <= c2; c++) {
            var col = numToAlpha(c);
            for (var r = r1; r <= r2; r++)
                cells.push("".concat(col).concat(r));
        }
        return cells;
    }
    function parseDeps(raw) {
        if (raw && !raw.startsWith("="))
            return [];
        var references = [];
        var withoutCrossSheet = raw.replace(/'[^']*'!\$?[A-Za-z]+\$?\d+(?::\$?[A-Za-z]+\$?\d+)?/g, "").replace(/[A-Za-z_][A-Za-z0-9_]*!\$?[A-Za-z]+\$?\d+(?::\$?[A-Za-z]+\$?\d+)?/g, "").replace(/"[^"]*"/g, '""').toUpperCase();
        var pattern = /(\$?[A-Z]+\$?\d+)(?::(\$?[A-Z]+\$?\d+))?/g;
        var match;
        while ((match = pattern.exec(withoutCrossSheet)) !== null) {
            var start = match[1].replace(/\$/g, "");
            if (match[2]) {
                var end = match[2].replace(/\$/g, "");
                references.push(expandRange(start, end));
            }
            else {
                references.push([start]);
            }
        }
        return references.length === 1 ? references[0] : Array.from(new Set(references.flat()));
    }
    function crossSheetReferences(raw) {
        if (!raw.startsWith("=") || !raw.includes("!"))
            return [];
        var pattern = /(?:'([^']*)'|([A-Za-z_][A-Za-z0-9_]*))!\$?([A-Za-z]+)\$?(\d+)(?::\$?([A-Za-z]+)\$?(\d+))?/g;
        return __spreadArray([], __read(raw.matchAll(pattern)), false).flatMap(function (m) {
            var start = "".concat(m[3]).concat(m[4]).toUpperCase();
            var ids = m[5] ? expandRange(start, "".concat(m[5]).concat(m[6]).toUpperCase()) : [start];
            return ids.map(function (id) {
                var _a;
                return { sheet: (_a = m[1]) != null ? _a : m[2], id: id };
            });
        });
    }
    var FUNCTIONS_META = [
        { name: "SUM", signature: "SUM(number1, [number2], ...)", description: "Add numbers or a range" },
        { name: "AVERAGE", signature: "AVERAGE(number1, [number2], ...)", description: "Mean of numbers or a range" },
        { name: "COUNT", signature: "COUNT(value1, [value2], ...)", description: "Count numeric cells" },
        { name: "COUNTA", signature: "COUNTA(value1, [value2], ...)", description: "Count non-empty cells" },
        { name: "MIN", signature: "MIN(number1, [number2], ...)", description: "Smallest value" },
        { name: "MAX", signature: "MAX(number1, [number2], ...)", description: "Largest value" },
        { name: "ROUND", signature: "ROUND(number, digits)", description: "Round to N decimal places" },
        { name: "ROUNDUP", signature: "ROUNDUP(number, digits)", description: "Round up to N decimal places" },
        { name: "ROUNDDOWN", signature: "ROUNDDOWN(number, digits)", description: "Round down to N decimal places" },
        { name: "ABS", signature: "ABS(number)", description: "Absolute value" },
        { name: "MOD", signature: "MOD(number, divisor)", description: "Remainder after division" },
        { name: "IF", signature: "IF(condition, value_if_true, [value_if_false])", description: "Conditional value" },
        { name: "IFS", signature: "IFS(condition1, value1, ...)", description: "Multiple conditions" },
        { name: "AND", signature: "AND(logical1, [logical2], ...)", description: "True if all arguments are true" },
        { name: "OR", signature: "OR(logical1, [logical2], ...)", description: "True if any argument is true" },
        { name: "NOT", signature: "NOT(logical)", description: "Reverse a logical value" },
        { name: "IFERROR", signature: "IFERROR(value, value_if_error)", description: "Return fallback on error" },
        { name: "VLOOKUP", signature: "VLOOKUP(lookup_value, table, col_index, [exact])", description: "Vertical lookup in a table" },
        { name: "HLOOKUP", signature: "HLOOKUP(lookup_value, table, row_index, [exact])", description: "Horizontal lookup in a table" },
        { name: "XLOOKUP", signature: "XLOOKUP(lookup_value, lookup_array, return_array, [if_not_found])", description: "Flexible modern lookup" },
        { name: "INDEX", signature: "INDEX(array, row_num, [col_num])", description: "Return value at position" },
        { name: "MATCH", signature: "MATCH(lookup_value, lookup_array, [match_type])", description: "Find position of a value" },
        { name: "OFFSET", signature: "OFFSET(reference, rows, cols)", description: "Dynamic cell reference" },
        { name: "CONCAT", signature: "CONCAT(text1, [text2], ...)", description: "Join text together" },
        { name: "CONCATENATE", signature: "CONCATENATE(text1, [text2], ...)", description: "Join text together" },
        { name: "TEXTJOIN", signature: "TEXTJOIN(delimiter, ignore_empty, text1, ...)", description: "Join text with a delimiter" },
        { name: "LEFT", signature: "LEFT(text, [num_chars])", description: "First N characters" },
        { name: "RIGHT", signature: "RIGHT(text, [num_chars])", description: "Last N characters" },
        { name: "MID", signature: "MID(text, start, num_chars)", description: "Substring from position" },
        { name: "LEN", signature: "LEN(text)", description: "Number of characters" },
        { name: "TRIM", signature: "TRIM(text)", description: "Remove extra spaces" },
        { name: "UPPER", signature: "UPPER(text)", description: "Convert to uppercase" },
        { name: "LOWER", signature: "LOWER(text)", description: "Convert to lowercase" },
        { name: "PROPER", signature: "PROPER(text)", description: "Capitalize each word" },
        { name: "SUBSTITUTE", signature: "SUBSTITUTE(text, old_text, new_text, [occurrence])", description: "Replace text occurrences" },
        { name: "FIND", signature: "FIND(find_text, within_text, [start_num])", description: "Position of text (case-sensitive)" },
        { name: "SEARCH", signature: "SEARCH(find_text, within_text, [start_num])", description: "Position of text (case-insensitive)" },
        { name: "TODAY", signature: "TODAY()", description: "Current date" },
        { name: "NOW", signature: "NOW()", description: "Current date and time" },
        { name: "DATE", signature: "DATE(year, month, day)", description: "Build a date from parts" },
        { name: "YEAR", signature: "YEAR(date)", description: "Year from a date" },
        { name: "MONTH", signature: "MONTH(date)", description: "Month from a date" },
        { name: "DAY", signature: "DAY(date)", description: "Day from a date" },
        { name: "DATEDIF", signature: "DATEDIF(start_date, end_date, unit)", description: "Difference between dates" },
        { name: "EOMONTH", signature: "EOMONTH(start_date, months)", description: "Last day of a month" },
        { name: "WORKDAY", signature: "WORKDAY(start_date, days)", description: "Date N workdays away" },
        { name: "NETWORKDAYS", signature: "NETWORKDAYS(start_date, end_date)", description: "Count working days between dates" },
        { name: "DATEADD", signature: "DATEADD(date, days, [months], [years])", description: "Add days/months/years to a date" },
        { name: "TIMEADD", signature: "TIMEADD(time, seconds, minutes, hours)", description: "Add seconds/minutes/hours to a time" },
        { name: "SUMIF", signature: "SUMIF(range, criteria, [sum_range])", description: "Sum cells matching criteria" },
        { name: "SUMIFS", signature: "SUMIFS(sum_range, criteria_range1, criteria1, ...)", description: "Sum with multiple criteria" },
        { name: "COUNTIF", signature: "COUNTIF(range, criteria)", description: "Count cells matching criteria" },
        { name: "COUNTIFS", signature: "COUNTIFS(criteria_range1, criteria1, ...)", description: "Count with multiple criteria" },
        { name: "AVERAGEIF", signature: "AVERAGEIF(range, criteria, [average_range])", description: "Average cells matching criteria" },
        { name: "AVERAGEIFS", signature: "AVERAGEIFS(average_range, criteria_range1, criteria1, ...)", description: "Average with multiple criteria" },
        { name: "MEDIAN", signature: "MEDIAN(number1, [number2], ...)", description: "Middle value" },
        { name: "STDEV", signature: "STDEV(number1, [number2], ...)", description: "Sample standard deviation" },
        { name: "STDEV.S", signature: "STDEV.S(number1, [number2], ...)", description: "Sample standard deviation" },
        { name: "STDEV.P", signature: "STDEV.P(number1, [number2], ...)", description: "Population standard deviation" },
        { name: "STDEVP", signature: "STDEVP(number1, [number2], ...)", description: "Population standard deviation" },
        { name: "FILTER", signature: "FILTER(array, include, [if_empty])", description: "Return matching rows" },
        { name: "SORT", signature: "SORT(array, [sort_index], [sort_order])", description: "Sort an array" },
        { name: "SORTBY", signature: "SORTBY(array, by_array, [sort_order])", description: "Sort by another array" },
        { name: "UNIQUE", signature: "UNIQUE(array)", description: "Distinct values from an array" },
        { name: "SEQUENCE", signature: "SEQUENCE(rows, [cols], [start], [step])", description: "Generate a number series" },
        { name: "RANDARRAY", signature: "RANDARRAY([rows], [cols])", description: "Random array of numbers" },
        { name: "PMT", signature: "PMT(rate, nper, pv, [fv], [type])", description: "Loan payment amount" },
        { name: "NPV", signature: "NPV(rate, value1, [value2], ...)", description: "Net present value" },
        { name: "IRR", signature: "IRR(values, [guess])", description: "Internal rate of return" }
    ];
    var FUNCTIONS = FUNCTIONS_META.map(function (f) { return f.name; });
    function isRange(arg) {
        return Array.isArray(arg);
    }
    var CROSS_SHEET_SEP = "";
    function makeCrossSheetId(sheetName, cellId) {
        return "".concat(CROSS_SHEET_SEP).concat(sheetName).concat(CROSS_SHEET_SEP).concat(cellId);
    }
    function getNumValues(arg, data) {
        var e_2, _0;
        var _a, _b;
        if (isRange(arg)) {
            var numbers = [];
            try {
                for (var arg_1 = __values(arg), arg_1_1 = arg_1.next(); !arg_1_1.done; arg_1_1 = arg_1.next()) {
                    var id = arg_1_1.value;
                    var n2 = parseFloat((_b = (_a = data.get(id)) == null ? void 0 : _a.value) != null ? _b : "");
                    if (!isNaN(n2))
                        numbers.push(n2);
                }
            }
            catch (e_2_1) { e_2 = { error: e_2_1 }; }
            finally {
                try {
                    if (arg_1_1 && !arg_1_1.done && (_0 = arg_1.return)) _0.call(arg_1);
                }
                finally { if (e_2) throw e_2.error; }
            }
            return numbers;
        }
        var n = typeof arg === "number" ? arg : parseFloat(String(arg));
        return isNaN(n) ? [] : [n];
    }
    function getStrValues(arg, data) {
        if (isRange(arg))
            return arg.map(function (id) {
                var _a, _b;
                return (_b = (_a = data.get(id)) == null ? void 0 : _a.value) != null ? _b : "";
            });
        return [String(arg === null || arg === void 0 ? "" : arg)];
    }
    function toStr(arg, data) {
        var _a, _b;
        if (isRange(arg))
            return (_b = (_a = data.get(arg[0])) == null ? void 0 : _a.value) != null ? _b : "";
        return String(arg === null || arg === void 0 ? "" : arg);
    }
    function toNum(arg) {
        if (isRange(arg))
            return NaN;
        return typeof arg === "number" ? arg : parseFloat(String(arg));
    }
    function isTruthy(arg, data) {
        var _a, _b;
        if (isRange(arg)) {
            var val = (_b = (_a = data.get(arg[0])) == null ? void 0 : _a.value) != null ? _b : "";
            var n = parseFloat(val);
            return isNaN(n) ? val !== "" && val.toLowerCase() !== "false" : n !== 0;
        }
        if (typeof arg === "number")
            return arg !== 0;
        var s = String(arg).toLowerCase();
        return s !== "" && s !== "false" && s !== "0";
    }
    function isErrorVal(v) {
        return typeof v === "string" && v.startsWith("#");
    }
    function parseDate(arg, data) {
        var _a, _b;
        var s = isRange(arg) ? (_b = (_a = data.get(arg[0])) == null ? void 0 : _a.value) != null ? _b : "" : String(arg);
        if (!s.trim())
            return null;
        var d = parseCellDateValue(s);
        return isNaN(d.getTime()) ? null : d;
    }
    function dateToStr(d) {
        var y = d.getUTCFullYear();
        var m = String(d.getUTCMonth() + 1).padStart(2, "0");
        var dy = String(d.getUTCDate()).padStart(2, "0");
        return "".concat(y, "-").concat(m, "-").concat(dy);
    }
    function parseTimeSerial(arg, data) {
        var _a, _b;
        var s = isRange(arg) ? (_b = (_a = data.get(arg[0])) == null ? void 0 : _a.value) != null ? _b : "" : String(arg);
        if (!s)
            return null;
        if (/^-?\d+(\.\d+)?$/.test(s.trim()))
            return parseFloat(s);
        return dateStringToSerial(s);
    }
    function timeToStr(dayFraction) {
        var wrapped = (dayFraction % 1 + 1) % 1;
        var totalSeconds = Math.round(wrapped * 86400);
        var h = Math.floor(totalSeconds / 3600);
        var m = Math.floor(totalSeconds % 3600 / 60);
        var s = totalSeconds % 60;
        return "".concat(String(h).padStart(2, "0"), ":").concat(String(m).padStart(2, "0"), ":").concat(String(s).padStart(2, "0"));
    }
    function isWeekend(d) {
        var dow = d.getUTCDay();
        return dow === 0 || dow === 6;
    }
    function matchesCriterion(cellValue, criterion) {
        var c = String(criterion);
        var m = c.match(/^(>=|<=|<>|>|<|=)(.*)$/);
        if (m) {
            var op = m[1], rhs = m[2];
            var lhsNum2 = parseFloat(cellValue), rhsNum2 = parseFloat(rhs);
            if (!isNaN(lhsNum2) && !isNaN(rhsNum2)) {
                switch (op) {
                    case ">":
                        return lhsNum2 > rhsNum2;
                    case "<":
                        return lhsNum2 < rhsNum2;
                    case ">=":
                        return lhsNum2 >= rhsNum2;
                    case "<=":
                        return lhsNum2 <= rhsNum2;
                    case "<>":
                        return lhsNum2 !== rhsNum2;
                    case "=":
                        return lhsNum2 === rhsNum2;
                }
            }
            switch (op) {
                case "=":
                    return cellValue.toLowerCase() === rhs.toLowerCase();
                case "<>":
                    return cellValue.toLowerCase() !== rhs.toLowerCase();
                default:
                    return false;
            }
        }
        if (c.includes("*") || c.includes("?")) {
            var pattern = "^" + c.replace(/[.+^${}()|[\]\\]/g, "\\$&").replace(/\*/g, ".*").replace(/\?/g, ".") + "$";
            return new RegExp(pattern, "i").test(cellValue);
        }
        var lhsNum = parseFloat(cellValue), rhsNum = parseFloat(c);
        if (!isNaN(lhsNum) && !isNaN(rhsNum))
            return lhsNum === rhsNum;
        return cellValue.toLowerCase() === c.toLowerCase();
    }
    function organizeByRow(cells) {
        var e_3, _0;
        var rowMap = new Map();
        try {
            for (var cells_1 = __values(cells), cells_1_1 = cells_1.next(); !cells_1_1.done; cells_1_1 = cells_1.next()) {
                var id = cells_1_1.value;
                var mm = id.match(/^([A-Z]+)(\d+)$/);
                if (!mm)
                    continue;
                var col = alphaToNum(mm[1]), row = parseInt(mm[2]);
                if (!rowMap.has(row))
                    rowMap.set(row, new Map());
                rowMap.get(row).set(col, id);
            }
        }
        catch (e_3_1) { e_3 = { error: e_3_1 }; }
        finally {
            try {
                if (cells_1_1 && !cells_1_1.done && (_0 = cells_1.return)) _0.call(cells_1);
            }
            finally { if (e_3) throw e_3.error; }
        }
        return __spreadArray([], __read(rowMap.entries()), false).sort(function (a, b) { return a[0] - b[0]; }).map(function (_0) {
            var _1 = __read(_0, 2), colMap = _1[1];
            return __spreadArray([], __read(colMap.entries()), false).sort(function (a, b) { return a[0] - b[0]; }).map(function (_0) {
                var _1 = __read(_0, 2), id = _1[1];
                return id;
            });
        });
    }
    function organizeByCol(cells) {
        var e_4, _0;
        var colMap = new Map();
        try {
            for (var cells_2 = __values(cells), cells_2_1 = cells_2.next(); !cells_2_1.done; cells_2_1 = cells_2.next()) {
                var id = cells_2_1.value;
                var mm = id.match(/^([A-Z]+)(\d+)$/);
                if (!mm)
                    continue;
                var col = alphaToNum(mm[1]), row = parseInt(mm[2]);
                if (!colMap.has(col))
                    colMap.set(col, new Map());
                colMap.get(col).set(row, id);
            }
        }
        catch (e_4_1) { e_4 = { error: e_4_1 }; }
        finally {
            try {
                if (cells_2_1 && !cells_2_1.done && (_0 = cells_2.return)) _0.call(cells_2);
            }
            finally { if (e_4) throw e_4.error; }
        }
        return __spreadArray([], __read(colMap.entries()), false).sort(function (a, b) { return a[0] - b[0]; }).map(function (_0) {
            var _1 = __read(_0, 2), rowMap = _1[1];
            return __spreadArray([], __read(rowMap.entries()), false).sort(function (a, b) { return a[0] - b[0]; }).map(function (_0) {
                var _1 = __read(_0, 2), id = _1[1];
                return id;
            });
        });
    }
    var Unsupported = (function () {
        function Unsupported() {
        }
        return Unsupported;
    }());
    function tryReadCellRef(s, i) {
        if (i >= s.length)
            return null;
        var j = i;
        var dollarCol = s[j] === "$";
        if (dollarCol)
            j++;
        if (j >= s.length || !/[A-Za-z]/.test(s[j]))
            return null;
        var colStart = j;
        while (j < s.length && /[A-Za-z]/.test(s[j]))
            j++;
        var col = s.slice(colStart, j).toUpperCase();
        var dollarRow = s[j] === "$";
        if (dollarRow)
            j++;
        if (j >= s.length || !/\d/.test(s[j]))
            return null;
        var k = j;
        while (k < s.length && /\d/.test(s[k]))
            k++;
        var row = s.slice(j, k);
        return { cell: "".concat(dollarCol ? "$" : "").concat(col).concat(dollarRow ? "$" : "").concat(row), end: k };
    }
    function tokenize(s) {
        var _a;
        var tokens = [];
        var i = 0;
        while (i < s.length) {
            var ch = s[i];
            if (/\s/.test(ch)) {
                i++;
                continue;
            }
            if (ch === "+") {
                tokens.push({ type: "PLUS" });
                i++;
                continue;
            }
            if (ch === "-") {
                tokens.push({ type: "MINUS" });
                i++;
                continue;
            }
            if (ch === "*") {
                tokens.push({ type: "STAR" });
                i++;
                continue;
            }
            if (ch === "/") {
                tokens.push({ type: "SLASH" });
                i++;
                continue;
            }
            if (ch === "(") {
                tokens.push({ type: "LPAREN" });
                i++;
                continue;
            }
            if (ch === ")") {
                tokens.push({ type: "RPAREN" });
                i++;
                continue;
            }
            if (ch === ",") {
                tokens.push({ type: "COMMA" });
                i++;
                continue;
            }
            if (ch === ":") {
                tokens.push({ type: "COLON" });
                i++;
                continue;
            }
            if (ch === "&") {
                tokens.push({ type: "AMPERSAND" });
                i++;
                continue;
            }
            if (ch === "<") {
                if (s[i + 1] === "=") {
                    tokens.push({ type: "LTE" });
                    i += 2;
                }
                else if (s[i + 1] === ">") {
                    tokens.push({ type: "NEQ" });
                    i += 2;
                }
                else {
                    tokens.push({ type: "LT" });
                    i++;
                }
                continue;
            }
            if (ch === ">") {
                if (s[i + 1] === "=") {
                    tokens.push({ type: "GTE" });
                    i += 2;
                }
                else {
                    tokens.push({ type: "GT" });
                    i++;
                }
                continue;
            }
            if (ch === "=") {
                tokens.push({ type: "EQ" });
                i++;
                continue;
            }
            if (s.startsWith("#REF!", i)) {
                tokens.push({ type: "STRING", value: "#REF!" });
                i += 5;
                continue;
            }
            if (ch === '"') {
                var j = i + 1, str = "";
                while (j < s.length && s[j] !== '"')
                    str += s[j++];
                tokens.push({ type: "STRING", value: str });
                i = j + 1;
                continue;
            }
            if (ch === "'") {
                var j = i + 1, sheetName = "";
                while (j < s.length && s[j] !== "'")
                    sheetName += s[j++];
                if (s[j] === "'" && s[j + 1] === "!") {
                    var afterBang = j + 2;
                    var cellRef = tryReadCellRef(s, afterBang);
                    if (cellRef) {
                        if (s[cellRef.end] === ":") {
                            var endRef = tryReadCellRef(s, cellRef.end + 1);
                            if (endRef) {
                                tokens.push({ type: "SHEET_RANGE", sheet: sheetName, start: cellRef.cell, end: endRef.cell });
                                i = endRef.end;
                                continue;
                            }
                        }
                        tokens.push({ type: "SHEET_CELL", sheet: sheetName, cell: cellRef.cell });
                        i = cellRef.end;
                        continue;
                    }
                }
                throw new Unsupported();
            }
            if (/\d/.test(ch) || ch === "." && /\d/.test((_a = s[i + 1]) != null ? _a : "")) {
                var j = i;
                while (j < s.length && /[\d.]/.test(s[j]))
                    j++;
                tokens.push({ type: "NUMBER", value: parseFloat(s.slice(i, j)) });
                i = j;
                continue;
            }
            if (ch === "$" && i + 1 < s.length && /[A-Za-z]/.test(s[i + 1])) {
                var j = i + 1;
                while (j < s.length && /[A-Za-z]/.test(s[j]))
                    j++;
                var k = j;
                if (k < s.length && s[k] === "$")
                    k++;
                if (k < s.length && /\d/.test(s[k])) {
                    while (k < s.length && /\d/.test(s[k]))
                        k++;
                    var colPart = "$" + s.slice(i + 1, j).toUpperCase();
                    var dollarRow = s[j] === "$" ? "$" : "";
                    var rowPart = dollarRow + s.slice(j + (dollarRow ? 1 : 0), k);
                    tokens.push({ type: "CELL", value: colPart + rowPart });
                    i = k;
                    continue;
                }
                throw new Unsupported();
            }
            if (/[A-Za-z_]/.test(ch)) {
                var j = i;
                while (j < s.length && /[A-Za-z_]/.test(s[j]))
                    j++;
                var name = s.slice(i, j).toUpperCase();
                var end = j;
                if (s[end] === ".") {
                    var k = end + 1;
                    while (k < s.length && /[A-Za-z]/.test(s[k]))
                        k++;
                    if (k > end + 1) {
                        name = name + "." + s.slice(end + 1, k).toUpperCase();
                        end = k;
                    }
                }
                if (name === "TRUE") {
                    tokens.push({ type: "NUMBER", value: 1 });
                    i = end;
                    continue;
                }
                if (name === "FALSE") {
                    tokens.push({ type: "NUMBER", value: 0 });
                    i = end;
                    continue;
                }
                if (s[end] === "(") {
                    tokens.push({ type: "FUNC", value: name });
                    i = end;
                    continue;
                }
                if (s[j] === "$" && /\d/.test(s[j + 1])) {
                    var k = j + 1;
                    while (k < s.length && /\d/.test(s[k]))
                        k++;
                    tokens.push({ type: "CELL", value: s.slice(i, j).toUpperCase() + "$" + s.slice(j + 1, k) });
                    i = k;
                    continue;
                }
                if (s[end] === "!") {
                    var afterBang = end + 1;
                    var cellRef = tryReadCellRef(s, afterBang);
                    if (cellRef) {
                        var sheetName = s.slice(i, end);
                        if (s[cellRef.end] === ":") {
                            var endRef = tryReadCellRef(s, cellRef.end + 1);
                            if (endRef) {
                                tokens.push({ type: "SHEET_RANGE", sheet: sheetName, start: cellRef.cell, end: endRef.cell });
                                i = endRef.end;
                                continue;
                            }
                        }
                        tokens.push({ type: "SHEET_CELL", sheet: sheetName, cell: cellRef.cell });
                        i = cellRef.end;
                        continue;
                    }
                }
                if (/\d/.test(s[j])) {
                    var k = j;
                    while (k < s.length && /\d/.test(s[k]))
                        k++;
                    if (s[k] === "!") {
                        var afterBang = k + 1;
                        var cellRef = tryReadCellRef(s, afterBang);
                        if (cellRef) {
                            var sheetName = s.slice(i, k);
                            if (s[cellRef.end] === ":") {
                                var endRef = tryReadCellRef(s, cellRef.end + 1);
                                if (endRef) {
                                    tokens.push({ type: "SHEET_RANGE", sheet: sheetName, start: cellRef.cell, end: endRef.cell });
                                    i = endRef.end;
                                    continue;
                                }
                            }
                            tokens.push({ type: "SHEET_CELL", sheet: sheetName, cell: cellRef.cell });
                            i = cellRef.end;
                            continue;
                        }
                    }
                    tokens.push({ type: "CELL", value: (s.slice(i, j) + s.slice(j, k)).toUpperCase() });
                    i = k;
                    continue;
                }
                throw new Unsupported();
            }
            throw new Unsupported();
        }
        return tokens;
    }
    var FormulaParser = (function () {
        function class_1(tokens, data, allSheets) {
            this.tokens = tokens;
            this.data = data;
            this.allSheets = allSheets;
            __publicField(this, "pos", 0);
            __publicField(this, "unsupported", false);
            __publicField(this, "mergedData");
            this.mergedData = data;
        }
        class_1.prototype.findSheet = function (name) {
            var _a;
            if (!this.allSheets)
                return null;
            var lower = name.toLowerCase();
            var found = this.allSheets.find(function (s) { return s.name.toLowerCase() === lower; });
            return (_a = found == null ? void 0 : found.data) != null ? _a : null;
        };
        class_1.prototype.ensureCrossSheetCells = function (sheetName, cellIds) {
            var e_5, _0;
            var sheetData = this.findSheet(sheetName);
            if (!sheetData)
                return null;
            if (this.mergedData === this.data) {
                this.mergedData = new Map(this.data);
            }
            var namespacedIds = [];
            try {
                for (var cellIds_1 = __values(cellIds), cellIds_1_1 = cellIds_1.next(); !cellIds_1_1.done; cellIds_1_1 = cellIds_1.next()) {
                    var cellId = cellIds_1_1.value;
                    var plainCellId = cellId.replace(/\$/g, "");
                    var nsId = makeCrossSheetId(sheetName, plainCellId);
                    if (!this.mergedData.has(nsId)) {
                        var cell = sheetData.get(plainCellId);
                        if (cell) {
                            this.mergedData.set(nsId, __assign(__assign({}, cell), { id: nsId }));
                        }
                        else {
                            this.mergedData.set(nsId, { id: nsId, value: "", raw: "", edit: false });
                        }
                    }
                    namespacedIds.push(nsId);
                }
            }
            catch (e_5_1) { e_5 = { error: e_5_1 }; }
            finally {
                try {
                    if (cellIds_1_1 && !cellIds_1_1.done && (_0 = cellIds_1.return)) _0.call(cellIds_1);
                }
                finally { if (e_5) throw e_5.error; }
            }
            return namespacedIds;
        };
        class_1.prototype.peek = function () {
            return this.tokens[this.pos];
        };
        class_1.prototype.consume = function () {
            return this.tokens[this.pos++];
        };
        class_1.prototype.evaluate = function () {
            var _a;
            var value = this.parseExpr();
            while (((_a = this.peek()) == null ? void 0 : _a.type) === "RPAREN")
                this.consume();
            if (this.peek())
                throw new Unsupported();
            return value;
        };
        class_1.prototype.parseExpr = function () {
            var left = this.parseConcat();
            var CMP = ["EQ", "NEQ", "LT", "GT", "LTE", "GTE"];
            while (this.peek() && CMP.includes(this.peek().type)) {
                var op = this.consume();
                var right = this.parseConcat();
                var lStr = String(left).toLowerCase(), rStr = String(right).toLowerCase();
                var lNum = typeof left === "number" ? left : parseFloat(String(left));
                var rNum = typeof right === "number" ? right : parseFloat(String(right));
                var numCmp = !isNaN(lNum) && !isNaN(rNum);
                switch (op.type) {
                    case "EQ":
                        left = (numCmp ? lNum === rNum : lStr === rStr) ? 1 : 0;
                        break;
                    case "NEQ":
                        left = (numCmp ? lNum !== rNum : lStr !== rStr) ? 1 : 0;
                        break;
                    case "LT":
                        left = (numCmp ? lNum < rNum : lStr < rStr) ? 1 : 0;
                        break;
                    case "GT":
                        left = (numCmp ? lNum > rNum : lStr > rStr) ? 1 : 0;
                        break;
                    case "LTE":
                        left = (numCmp ? lNum <= rNum : lStr <= rStr) ? 1 : 0;
                        break;
                    case "GTE":
                        left = (numCmp ? lNum >= rNum : lStr >= rStr) ? 1 : 0;
                        break;
                }
            }
            return left;
        };
        class_1.prototype.parseConcat = function () {
            var _a;
            var left = this.parseAdd();
            while (((_a = this.peek()) == null ? void 0 : _a.type) === "AMPERSAND") {
                this.consume();
                left = String(left) + String(this.parseAdd());
            }
            return left;
        };
        class_1.prototype.cellScalar = function (raw) {
            var serial = dateStringToSerial(raw);
            if (serial !== null)
                return serial;
            var n = parseFloat(raw);
            return isNaN(n) ? raw : n;
        };
        class_1.prototype.coerceNum = function (v) {
            if (typeof v === "number")
                return v;
            var s = String(v);
            if (s === "")
                return 0;
            return parseFloat(s);
        };
        class_1.prototype.parseAdd = function () {
            var _a, _b;
            var left = this.parseMul();
            while (((_a = this.peek()) == null ? void 0 : _a.type) === "PLUS" || ((_b = this.peek()) == null ? void 0 : _b.type) === "MINUS") {
                var op = this.consume();
                var right = this.parseMul();
                if (isErrorVal(left))
                    continue;
                if (isErrorVal(right)) {
                    left = right;
                    continue;
                }
                var l = this.coerceNum(left);
                var r = this.coerceNum(right);
                left = op.type === "PLUS" ? l + r : l - r;
            }
            return left;
        };
        class_1.prototype.parseMul = function () {
            var _a, _b;
            var left = this.parseUnary();
            while (((_a = this.peek()) == null ? void 0 : _a.type) === "STAR" || ((_b = this.peek()) == null ? void 0 : _b.type) === "SLASH") {
                var op = this.consume();
                var right = this.parseUnary();
                if (isErrorVal(left))
                    continue;
                if (isErrorVal(right)) {
                    left = right;
                    continue;
                }
                var l = this.coerceNum(left);
                var r = this.coerceNum(right);
                if (op.type === "SLASH") {
                    left = r === 0 ? "#DIV/0!" : l / r;
                }
                else {
                    left = l * r;
                }
            }
            return left;
        };
        class_1.prototype.parseUnary = function () {
            var _a;
            if (((_a = this.peek()) == null ? void 0 : _a.type) === "MINUS") {
                this.consume();
                var v = this.parsePrimary();
                return isErrorVal(v) ? v : -this.coerceNum(v);
            }
            return this.parsePrimary();
        };
        class_1.prototype.parsePrimary = function () {
            var _a, _b, _c, _d, _e, _f, _g;
            var tok = this.peek();
            if (!tok)
                return 0;
            if (tok.type === "NUMBER") {
                this.consume();
                return tok.value;
            }
            if (tok.type === "STRING") {
                this.consume();
                return tok.value;
            }
            if (tok.type === "CELL") {
                this.consume();
                var cellId = tok.value.replace(/\$/g, "");
                var raw = (_b = (_a = this.data.get(cellId)) == null ? void 0 : _a.value) != null ? _b : "";
                return this.cellScalar(raw);
            }
            if (tok.type === "SHEET_CELL") {
                this.consume();
                var nsIds = this.ensureCrossSheetCells(tok.sheet, [tok.cell]);
                if (!nsIds)
                    return "#REF!";
                var raw = (_d = (_c = this.mergedData.get(nsIds[0])) == null ? void 0 : _c.value) != null ? _d : "";
                return this.cellScalar(raw);
            }
            if (tok.type === "SHEET_RANGE") {
                this.consume();
                var cells = expandRange(tok.start.replace(/\$/g, ""), tok.end.replace(/\$/g, ""));
                var nsIds = this.ensureCrossSheetCells(tok.sheet, cells);
                if (!nsIds)
                    return "#REF!";
                var raw = nsIds.length > 0 ? (_f = (_e = this.mergedData.get(nsIds[0])) == null ? void 0 : _e.value) != null ? _f : "" : "";
                return this.cellScalar(raw);
            }
            if (tok.type === "FUNC") {
                this.consume();
                this.consume();
                var args = this.parseFuncArgs();
                this.consume();
                return this.applyFunc(tok.value, args);
            }
            if (tok.type === "LPAREN") {
                this.consume();
                var v = this.parseExpr();
                if (((_g = this.peek()) == null ? void 0 : _g.type) === "RPAREN")
                    this.consume();
                return v;
            }
            return 0;
        };
        class_1.prototype.parseFuncArgs = function () {
            var _a, _b;
            var args = [];
            if (((_a = this.peek()) == null ? void 0 : _a.type) === "RPAREN")
                return args;
            args.push(this.parseFuncArg());
            while (((_b = this.peek()) == null ? void 0 : _b.type) === "COMMA") {
                this.consume();
                args.push(this.parseFuncArg());
            }
            return args;
        };
        class_1.prototype.parseFuncArg = function () {
            var tok = this.peek();
            if ((tok == null ? void 0 : tok.type) === "CELL") {
                var next = this.tokens[this.pos + 1];
                if ((next == null ? void 0 : next.type) === "COLON") {
                    var startRaw = this.consume().value;
                    this.consume();
                    var endRaw = this.consume().value;
                    return expandRange(startRaw.replace(/\$/g, ""), endRaw.replace(/\$/g, ""));
                }
                if (!next || next.type === "COMMA" || next.type === "RPAREN") {
                    var cellRaw = this.consume().value;
                    return [cellRaw.replace(/\$/g, "")];
                }
            }
            if ((tok == null ? void 0 : tok.type) === "SHEET_RANGE") {
                this.consume();
                var cells = expandRange(tok.start.replace(/\$/g, ""), tok.end.replace(/\$/g, ""));
                var nsIds = this.ensureCrossSheetCells(tok.sheet, cells);
                return nsIds != null ? nsIds : [];
            }
            if ((tok == null ? void 0 : tok.type) === "SHEET_CELL") {
                this.consume();
                var nsIds = this.ensureCrossSheetCells(tok.sheet, [tok.cell]);
                return nsIds != null ? nsIds : [];
            }
            return this.parseExpr();
        };
        class_1.prototype.applyFunc = function (name, args) {
            try {
                return this._applyFunc(name, args);
            }
            catch (e) {
                return "#ERROR!";
            }
        };
        class_1.prototype._applyFunc = function (name, args) {
            var e_6, _0, e_7, _1, e_8, _2, e_9, _3;
            var _a, _b, _c, _d, _e, _f, _g, _h, _i, _j, _k, _l, _m, _n, _o, _p, _q, _r, _s, _t, _u, _v, _w, _x, _y, _z, _A, _B, _C, _D, _E, _F, _G, _H, _I, _J, _K, _L, _M, _N, _O, _P, _Q, _R, _S, _T, _U, _V, _W, _X, _Y, _Z, __, _$, _aa, _ba, _ca, _da, _ea, _fa, _ga, _ha, _ia, _ja, _ka, _la, _ma, _na, _oa, _pa;
            var data = this.mergedData;
            var nums = function (a) { return getNumValues(a, data); };
            var strs = function (a) { return getStrValues(a, data); };
            var str = function (a) { return toStr(a, data); };
            var num = function (a) { return toNum(a); };
            var bool = function (a) { return isTruthy(a, data); };
            var allNums = function () {
                var as = [];
                for (var _0 = 0; _0 < arguments.length; _0++) {
                    as[_0] = arguments[_0];
                }
                return as.flatMap(function (a) { return nums(a); });
            };
            switch (name) {
                case "SUM":
                    return allNums.apply(void 0, __spreadArray([], __read(args), false)).reduce(function (s, v) { return s + v; }, 0);
                case "AVERAGE": {
                    var ns = allNums.apply(void 0, __spreadArray([], __read(args), false));
                    return ns.length ? ns.reduce(function (s, v) { return s + v; }, 0) / ns.length : 0;
                }
                case "COUNT":
                    return allNums.apply(void 0, __spreadArray([], __read(args), false)).length;
                case "COUNTA":
                    return args.flatMap(function (a) { return strs(a); }).filter(function (v) { return v !== ""; }).length;
                case "MAX": {
                    var ns = allNums.apply(void 0, __spreadArray([], __read(args), false));
                    return ns.length ? ns.reduce(function (a, b) { return Math.max(a, b); }) : 0;
                }
                case "MIN": {
                    var ns = allNums.apply(void 0, __spreadArray([], __read(args), false));
                    return ns.length ? ns.reduce(function (a, b) { return Math.min(a, b); }) : 0;
                }
                case "ROUND": {
                    var dp = num((_a = args[1]) != null ? _a : 0), f = Math.pow(10, dp);
                    return Math.round(num(args[0]) * f) / f;
                }
                case "ROUNDUP": {
                    var dp = num((_b = args[1]) != null ? _b : 0), f = Math.pow(10, dp);
                    return Math.ceil(num(args[0]) * f) / f;
                }
                case "ROUNDDOWN": {
                    var dp = num((_c = args[1]) != null ? _c : 0), f = Math.pow(10, dp);
                    return Math.floor(num(args[0]) * f) / f;
                }
                case "ABS":
                    return Math.abs(num(args[0]));
                case "MOD": {
                    var d = num(args[1]);
                    if (d === 0)
                        return "#DIV/0!";
                    return num(args[0]) % d;
                }
                case "IF": {
                    var cond = bool(args[0]);
                    var branch = cond ? args[1] : (_d = args[2]) != null ? _d : 0;
                    if (branch === void 0)
                        return 0;
                    if (isRange(branch))
                        return (_f = (_e = data.get(branch[0])) == null ? void 0 : _e.value) != null ? _f : "";
                    return branch;
                }
                case "IFS": {
                    for (var i = 0; i + 1 < args.length; i += 2) {
                        if (bool(args[i])) {
                            var v = args[i + 1];
                            return isRange(v) ? (_h = (_g = data.get(v[0])) == null ? void 0 : _g.value) != null ? _h : "" : v;
                        }
                    }
                    return "#N/A";
                }
                case "AND":
                    return args.every(function (a) { return bool(a); }) ? 1 : 0;
                case "OR":
                    return args.some(function (a) { return bool(a); }) ? 1 : 0;
                case "NOT":
                    return bool(args[0]) ? 0 : 1;
                case "IFERROR": {
                    var v = args[0];
                    if (isErrorVal(v)) {
                        var fb = (_i = args[1]) != null ? _i : "";
                        return isRange(fb) ? (_k = (_j = data.get(fb[0])) == null ? void 0 : _j.value) != null ? _k : "" : fb;
                    }
                    return isRange(v) ? (_m = (_l = data.get(v[0])) == null ? void 0 : _l.value) != null ? _m : "" : v;
                }
                case "VLOOKUP": {
                    var lookupVal = str(args[0]);
                    var tableRange = isRange(args[1]) ? args[1] : [];
                    var colIdx = num(args[2]) - 1;
                    var exact = args[3] !== void 0 ? !bool(args[3]) : true;
                    if (!tableRange.length)
                        return "#N/A";
                    var rows = organizeByRow(tableRange);
                    if (exact) {
                        try {
                            for (var rows_1 = __values(rows), rows_1_1 = rows_1.next(); !rows_1_1.done; rows_1_1 = rows_1.next()) {
                                var row = rows_1_1.value;
                                var fv = (_o = (_n = data.get(row[0])) == null ? void 0 : _n.value) != null ? _o : "";
                                var numMatch = !isNaN(parseFloat(lookupVal)) && parseFloat(fv) === parseFloat(lookupVal);
                                if (numMatch || fv.toLowerCase() === lookupVal.toLowerCase()) {
                                    return (_q = (_p = data.get(row[colIdx])) == null ? void 0 : _p.value) != null ? _q : "#N/A";
                                }
                            }
                        }
                        catch (e_6_1) { e_6 = { error: e_6_1 }; }
                        finally {
                            try {
                                if (rows_1_1 && !rows_1_1.done && (_0 = rows_1.return)) _0.call(rows_1);
                            }
                            finally { if (e_6) throw e_6.error; }
                        }
                        return "#N/A";
                    }
                    var best = void 0;
                    var lNum = parseFloat(lookupVal);
                    try {
                        for (var rows_2 = __values(rows), rows_2_1 = rows_2.next(); !rows_2_1.done; rows_2_1 = rows_2.next()) {
                            var row = rows_2_1.value;
                            var fv = parseFloat((_s = (_r = data.get(row[0])) == null ? void 0 : _r.value) != null ? _s : "");
                            if (!isNaN(fv) && fv <= lNum)
                                best = (_t = data.get(row[colIdx])) == null ? void 0 : _t.value;
                            else
                                break;
                        }
                    }
                    catch (e_7_1) { e_7 = { error: e_7_1 }; }
                    finally {
                        try {
                            if (rows_2_1 && !rows_2_1.done && (_1 = rows_2.return)) _1.call(rows_2);
                        }
                        finally { if (e_7) throw e_7.error; }
                    }
                    return best != null ? best : "#N/A";
                }
                case "HLOOKUP": {
                    var lookupVal = str(args[0]);
                    var tableRange = isRange(args[1]) ? args[1] : [];
                    var rowIdx = num(args[2]) - 1;
                    var exact = args[3] !== void 0 ? !bool(args[3]) : true;
                    if (!tableRange.length)
                        return "#N/A";
                    var cols = organizeByCol(tableRange);
                    try {
                        for (var cols_1 = __values(cols), cols_1_1 = cols_1.next(); !cols_1_1.done; cols_1_1 = cols_1.next()) {
                            var col = cols_1_1.value;
                            var fv = (_v = (_u = data.get(col[0])) == null ? void 0 : _u.value) != null ? _v : "";
                            var numMatch = !isNaN(parseFloat(lookupVal)) && parseFloat(fv) === parseFloat(lookupVal);
                            if (exact ? numMatch || fv.toLowerCase() === lookupVal.toLowerCase() : parseFloat(fv) <= parseFloat(lookupVal)) {
                                return (_x = (_w = data.get(col[rowIdx])) == null ? void 0 : _w.value) != null ? _x : "#N/A";
                            }
                        }
                    }
                    catch (e_8_1) { e_8 = { error: e_8_1 }; }
                    finally {
                        try {
                            if (cols_1_1 && !cols_1_1.done && (_2 = cols_1.return)) _2.call(cols_1);
                        }
                        finally { if (e_8) throw e_8.error; }
                    }
                    return "#N/A";
                }
                case "XLOOKUP": {
                    var sv = str(args[0]);
                    var lr = isRange(args[1]) ? args[1] : [];
                    var rr = isRange(args[2]) ? args[2] : [];
                    var nf = args[3] !== void 0 ? str(args[3]) : "#N/A";
                    for (var i = 0; i < lr.length; i++) {
                        var cv = (_z = (_y = data.get(lr[i])) == null ? void 0 : _y.value) != null ? _z : "";
                        var numMatch = !isNaN(parseFloat(sv)) && parseFloat(cv) === parseFloat(sv);
                        if (numMatch || cv.toLowerCase() === sv.toLowerCase()) {
                            return rr[i] !== void 0 ? (_B = (_A = data.get(rr[i])) == null ? void 0 : _A.value) != null ? _B : "" : "";
                        }
                    }
                    return nf;
                }
                case "INDEX": {
                    var range = isRange(args[0]) ? args[0] : [];
                    var rowNum = num(args[1]);
                    var colNum = args[2] !== void 0 ? num(args[2]) : 1;
                    var rows = organizeByRow(range);
                    var row = rows[rowNum - 1];
                    if (!row)
                        return "#REF!";
                    var cell = row[colNum - 1];
                    return cell ? (_D = (_C = data.get(cell)) == null ? void 0 : _C.value) != null ? _D : "" : "#REF!";
                }
                case "MATCH": {
                    var sv = str(args[0]);
                    var range = isRange(args[1]) ? args[1] : [];
                    var mt = args[2] !== void 0 ? num(args[2]) : 0;
                    if (mt === 0) {
                        for (var i = 0; i < range.length; i++) {
                            var cv = (_F = (_E = data.get(range[i])) == null ? void 0 : _E.value) != null ? _F : "";
                            var numMatch = !isNaN(parseFloat(sv)) && parseFloat(cv) === parseFloat(sv);
                            if (numMatch || cv.toLowerCase() === sv.toLowerCase())
                                return i + 1;
                        }
                        return "#N/A";
                    }
                    var sn = parseFloat(sv);
                    var result = -1;
                    for (var i = 0; i < range.length; i++) {
                        var cn = parseFloat((_H = (_G = data.get(range[i])) == null ? void 0 : _G.value) != null ? _H : "");
                        if (mt === 1 && !isNaN(cn) && !isNaN(sn) && cn <= sn)
                            result = i + 1;
                        else if (mt === -1 && !isNaN(cn) && !isNaN(sn) && cn >= sn) {
                            return i + 1;
                        }
                    }
                    return result === -1 ? "#N/A" : result;
                }
                case "OFFSET": {
                    var refArr = isRange(args[0]) ? args[0] : [];
                    if (!refArr.length)
                        return "#REF!";
                    var mm = refArr[0].match(/^([A-Z]+)(\d+)$/);
                    if (!mm)
                        return "#REF!";
                    var col = alphaToNum(mm[1]) + num(args[1]);
                    var row = parseInt(mm[2]) + num(args[2]);
                    if (col < 1 || row < 1)
                        return "#REF!";
                    return (_J = (_I = data.get("".concat(numToAlpha(col)).concat(row))) == null ? void 0 : _I.value) != null ? _J : "";
                }
                case "CONCAT":
                case "CONCATENATE":
                    return args.map(function (a) { return strs(a).join(""); }).join("");
                case "TEXTJOIN": {
                    var delim = str(args[0]);
                    var ignoreEmpty = bool(args[1]);
                    var vals = args.slice(2).flatMap(function (a) { return strs(a); });
                    return (ignoreEmpty ? vals.filter(function (v) { return v !== ""; }) : vals).join(delim);
                }
                case "LEFT": {
                    var s = str(args[0]);
                    return s.slice(0, Math.max(0, num((_K = args[1]) != null ? _K : 1)));
                }
                case "RIGHT": {
                    var s = str(args[0]);
                    var n2 = args[1] !== void 0 ? num(args[1]) : 1;
                    return s.slice(Math.max(0, s.length - n2));
                }
                case "MID": {
                    var s = str(args[0]);
                    var start = num(args[1]) - 1;
                    return s.slice(Math.max(0, start), start + num(args[2]));
                }
                case "LEN":
                    return str(args[0]).length;
                case "TRIM":
                    return str(args[0]).replace(/\s+/g, " ").trim();
                case "UPPER":
                    return str(args[0]).toUpperCase();
                case "LOWER":
                    return str(args[0]).toLowerCase();
                case "PROPER":
                    return str(args[0]).toLowerCase().replace(/(?:^|[\s\-'])./g, function (c) { return c.toUpperCase(); });
                case "SUBSTITUTE": {
                    var s = str(args[0]), old = str(args[1]), rep_1 = str(args[2]);
                    if (!old)
                        return s;
                    if (args[3] === void 0)
                        return s.split(old).join(rep_1);
                    var occ_1 = num(args[3]);
                    var cnt_1 = 0;
                    return s.replace(new RegExp(old.replace(/[.*+?^${}()|[\]\\]/g, "\\$&"), "g"), function (m) {
                        cnt_1++;
                        return cnt_1 === occ_1 ? rep_1 : m;
                    });
                }
                case "FIND": {
                    var find = str(args[0]), within = str(args[1]);
                    var start = args[2] !== void 0 ? num(args[2]) - 1 : 0;
                    var pos = within.indexOf(find, start);
                    return pos === -1 ? "#VALUE!" : pos + 1;
                }
                case "SEARCH": {
                    var pat = str(args[0]).replace(/[.+^${}()|[\]\\]/g, "\\$&").replace(/\*/g, ".*").replace(/\?/g, ".");
                    var within = str(args[1]);
                    var start = args[2] !== void 0 ? num(args[2]) - 1 : 0;
                    var m2 = new RegExp(pat, "i").exec(within.slice(start));
                    return m2 ? m2.index + start + 1 : "#VALUE!";
                }
                case "TODAY": {
                    var now = new Date();
                    return dateToStr(new Date(Date.UTC(now.getFullYear(), now.getMonth(), now.getDate())));
                }
                case "NOW": {
                    var n = new Date();
                    return "".concat(dateToStr(new Date(Date.UTC(n.getFullYear(), n.getMonth(), n.getDate()))), " ") + timeToStr((n.getHours() * 3600 + n.getMinutes() * 60 + n.getSeconds()) / 86400);
                }
                case "DATE": {
                    var y = num(args[0]), mo = num(args[1]), d2 = num(args[2]);
                    return dateToStr(new Date(Date.UTC(y, mo - 1, d2)));
                }
                case "YEAR": {
                    var d = parseDate(args[0], data);
                    return d ? d.getUTCFullYear() : "#VALUE!";
                }
                case "MONTH": {
                    var d = parseDate(args[0], data);
                    return d ? d.getUTCMonth() + 1 : "#VALUE!";
                }
                case "DAY": {
                    var d = parseDate(args[0], data);
                    return d ? d.getUTCDate() : "#VALUE!";
                }
                case "DATEDIF": {
                    var d1 = parseDate(args[0], data), d2 = parseDate(args[1], data);
                    var unit = str(args[2]).toUpperCase();
                    if (!d1 || !d2)
                        return "#VALUE!";
                    var utcDiff = function (a, b) { return Math.floor((b.getTime() - a.getTime()) / 864e5); };
                    switch (unit) {
                        case "D":
                            return utcDiff(d1, d2);
                        case "M": {
                            var mo = (d2.getUTCFullYear() - d1.getUTCFullYear()) * 12 + (d2.getUTCMonth() - d1.getUTCMonth());
                            if (d2.getUTCDate() < d1.getUTCDate())
                                mo--;
                            return mo;
                        }
                        case "Y": {
                            var yr = d2.getUTCFullYear() - d1.getUTCFullYear();
                            if (d2.getUTCMonth() < d1.getUTCMonth() || d2.getUTCMonth() === d1.getUTCMonth() && d2.getUTCDate() < d1.getUTCDate())
                                yr--;
                            return yr;
                        }
                        case "MD": {
                            var day2 = d2.getUTCDate(), day1 = d1.getUTCDate();
                            if (day2 >= day1)
                                return day2 - day1;
                            return new Date(Date.UTC(d2.getUTCFullYear(), d2.getUTCMonth(), 0)).getUTCDate() - day1 + day2;
                        }
                        case "YM": {
                            var mo = (d2.getUTCFullYear() - d1.getUTCFullYear()) * 12 + (d2.getUTCMonth() - d1.getUTCMonth());
                            if (d2.getUTCDate() < d1.getUTCDate())
                                mo--;
                            return (mo % 12 + 12) % 12;
                        }
                        case "YD": {
                            var refMs = Date.UTC(d2.getUTCFullYear(), d1.getUTCMonth(), d1.getUTCDate());
                            if (refMs > d2.getTime())
                                refMs = Date.UTC(d2.getUTCFullYear() - 1, d1.getUTCMonth(), d1.getUTCDate());
                            return Math.floor((d2.getTime() - refMs) / 864e5);
                        }
                        default:
                            return "#VALUE!";
                    }
                }
                case "EOMONTH": {
                    var d = parseDate(args[0], data);
                    if (!d)
                        return "#VALUE!";
                    return dateToStr(new Date(Date.UTC(d.getUTCFullYear(), d.getUTCMonth() + num(args[1]) + 1, 0)));
                }
                case "WORKDAY": {
                    var d = parseDate(args[0], data);
                    if (!d)
                        return "#VALUE!";
                    var days = Math.round(num(args[1]));
                    var dir = days >= 0 ? 1 : -1;
                    days = Math.abs(days);
                    var ms = d.getTime();
                    while (days > 0) {
                        ms += dir * 864e5;
                        if (!isWeekend(new Date(ms)))
                            days--;
                    }
                    return dateToStr(new Date(ms));
                }
                case "NETWORKDAYS": {
                    var d1 = parseDate(args[0], data), d2 = parseDate(args[1], data);
                    if (!d1 || !d2)
                        return "#VALUE!";
                    var _4 = __read(d1 <= d2 ? [d1.getTime(), d2.getTime()] : [d2.getTime(), d1.getTime()], 2), sMs = _4[0], eMs = _4[1];
                    var count = 0;
                    for (var ms = sMs; ms <= eMs; ms += 864e5) {
                        if (!isWeekend(new Date(ms)))
                            count++;
                    }
                    return d1 <= d2 ? count : -count;
                }
                case "DATEADD": {
                    var d = parseDate(args[0], data);
                    if (!d)
                        return "#VALUE!";
                    var days = num((_L = args[1]) != null ? _L : 0), months = num((_M = args[2]) != null ? _M : 0), years = num((_N = args[3]) != null ? _N : 0);
                    return dateToStr(new Date(Date.UTC(d.getUTCFullYear() + years, d.getUTCMonth() + months, d.getUTCDate() + days)));
                }
                case "TIMEADD": {
                    var serial = parseTimeSerial(args[0], data);
                    if (serial === null)
                        return "#VALUE!";
                    var seconds = num((_O = args[1]) != null ? _O : 0), minutes = num((_P = args[2]) != null ? _P : 0), hours = num((_Q = args[3]) != null ? _Q : 0);
                    var delta = (seconds + minutes * 60 + hours * 3600) / 86400;
                    return timeToStr(serial + delta);
                }
                case "SUMIF": {
                    var range = isRange(args[0]) ? args[0] : [];
                    var crit = str(args[1]);
                    var sumRange = isRange(args[2]) ? args[2] : range;
                    var total = 0;
                    for (var i = 0; i < range.length; i++) {
                        if (matchesCriterion((_S = (_R = data.get(range[i])) == null ? void 0 : _R.value) != null ? _S : "", crit)) {
                            var n2 = parseFloat((_V = (_U = data.get((_T = sumRange[i]) != null ? _T : range[i])) == null ? void 0 : _U.value) != null ? _V : "");
                            if (!isNaN(n2))
                                total += n2;
                        }
                    }
                    return total;
                }
                case "SUMIFS": {
                    if (!isRange(args[0]))
                        return "#VALUE!";
                    var sumRange = args[0];
                    var total = 0;
                    for (var i = 0; i < sumRange.length; i++) {
                        var ok = true;
                        for (var j = 1; j + 1 < args.length; j += 2) {
                            if (!isRange(args[j])) {
                                ok = false;
                                break;
                            }
                            if (!matchesCriterion((_X = (_W = data.get(args[j][i])) == null ? void 0 : _W.value) != null ? _X : "", str(args[j + 1]))) {
                                ok = false;
                                break;
                            }
                        }
                        if (ok) {
                            var n2 = parseFloat((_Z = (_Y = data.get(sumRange[i])) == null ? void 0 : _Y.value) != null ? _Z : "");
                            if (!isNaN(n2))
                                total += n2;
                        }
                    }
                    return total;
                }
                case "COUNTIF": {
                    var range = isRange(args[0]) ? args[0] : [];
                    var crit_1 = str(args[1]);
                    return range.filter(function (id) {
                        var _a2, _b2;
                        return matchesCriterion((_b2 = (_a2 = data.get(id)) == null ? void 0 : _a2.value) != null ? _b2 : "", crit_1);
                    }).length;
                }
                case "COUNTIFS": {
                    if (!isRange(args[0]))
                        return 0;
                    var firstRange = args[0];
                    var count = 0;
                    for (var i = 0; i < firstRange.length; i++) {
                        var ok = true;
                        for (var j = 0; j + 1 < args.length; j += 2) {
                            if (!isRange(args[j])) {
                                ok = false;
                                break;
                            }
                            if (!matchesCriterion((_$ = (__ = data.get(args[j][i])) == null ? void 0 : __.value) != null ? _$ : "", str(args[j + 1]))) {
                                ok = false;
                                break;
                            }
                        }
                        if (ok)
                            count++;
                    }
                    return count;
                }
                case "AVERAGEIF": {
                    var range = isRange(args[0]) ? args[0] : [];
                    var crit = str(args[1]);
                    var avgRange = isRange(args[2]) ? args[2] : range;
                    var total = 0, cnt = 0;
                    for (var i = 0; i < range.length; i++) {
                        if (matchesCriterion((_ba = (_aa = data.get(range[i])) == null ? void 0 : _aa.value) != null ? _ba : "", crit)) {
                            var n2 = parseFloat((_ea = (_da = data.get((_ca = avgRange[i]) != null ? _ca : range[i])) == null ? void 0 : _da.value) != null ? _ea : "");
                            if (!isNaN(n2)) {
                                total += n2;
                                cnt++;
                            }
                        }
                    }
                    return cnt === 0 ? "#DIV/0!" : total / cnt;
                }
                case "AVERAGEIFS": {
                    if (!isRange(args[0]))
                        return "#VALUE!";
                    var avgRange = args[0];
                    var total = 0, cnt = 0;
                    for (var i = 0; i < avgRange.length; i++) {
                        var ok = true;
                        for (var j = 1; j + 1 < args.length; j += 2) {
                            if (!isRange(args[j])) {
                                ok = false;
                                break;
                            }
                            if (!matchesCriterion((_ga = (_fa = data.get(args[j][i])) == null ? void 0 : _fa.value) != null ? _ga : "", str(args[j + 1]))) {
                                ok = false;
                                break;
                            }
                        }
                        if (ok) {
                            var n2 = parseFloat((_ia = (_ha = data.get(avgRange[i])) == null ? void 0 : _ha.value) != null ? _ia : "");
                            if (!isNaN(n2)) {
                                total += n2;
                                cnt++;
                            }
                        }
                    }
                    return cnt === 0 ? "#DIV/0!" : total / cnt;
                }
                case "MEDIAN": {
                    var ns = allNums.apply(void 0, __spreadArray([], __read(args), false)).sort(function (a, b) { return a - b; });
                    if (!ns.length)
                        return 0;
                    var mid = Math.floor(ns.length / 2);
                    return ns.length % 2 !== 0 ? ns[mid] : (ns[mid - 1] + ns[mid]) / 2;
                }
                case "STDEV":
                case "STDEV.S": {
                    var ns = allNums.apply(void 0, __spreadArray([], __read(args), false));
                    if (ns.length < 2)
                        return 0;
                    var mean_1 = ns.reduce(function (s, v) { return s + v; }, 0) / ns.length;
                    return Math.sqrt(ns.reduce(function (s, v) { return s + Math.pow((v - mean_1), 2); }, 0) / (ns.length - 1));
                }
                case "STDEV.P":
                case "STDEVP": {
                    var ns = allNums.apply(void 0, __spreadArray([], __read(args), false));
                    if (!ns.length)
                        return 0;
                    var mean_2 = ns.reduce(function (s, v) { return s + v; }, 0) / ns.length;
                    return Math.sqrt(ns.reduce(function (s, v) { return s + Math.pow((v - mean_2), 2); }, 0) / ns.length);
                }
                case "FILTER": {
                    var arr = isRange(args[0]) ? args[0] : [];
                    var include = isRange(args[1]) ? args[1] : [];
                    var ifEmpty = args[2] !== void 0 ? str(args[2]) : "#CALC!";
                    var results = [];
                    for (var i = 0; i < arr.length; i++) {
                        var v = (_la = (_ka = data.get((_ja = include[i]) != null ? _ja : "")) == null ? void 0 : _ka.value) != null ? _la : "";
                        var n2 = parseFloat(v);
                        if (isNaN(n2) ? v !== "" && v.toLowerCase() !== "false" : n2 !== 0) {
                            results.push((_na = (_ma = data.get(arr[i])) == null ? void 0 : _ma.value) != null ? _na : "");
                        }
                    }
                    return results.length ? results.join(", ") : ifEmpty;
                }
                case "SORT": {
                    var arr = isRange(args[0]) ? args[0] : [];
                    var order_1 = args[2] !== void 0 ? num(args[2]) : 1;
                    var vals = arr.map(function (id) {
                        var _a2, _b2, _c2, _d2;
                        return { s: (_b2 = (_a2 = data.get(id)) == null ? void 0 : _a2.value) != null ? _b2 : "", n: parseFloat((_d2 = (_c2 = data.get(id)) == null ? void 0 : _c2.value) != null ? _d2 : "") };
                    });
                    vals.sort(function (a, b) {
                        if (!isNaN(a.n) && !isNaN(b.n))
                            return order_1 >= 0 ? a.n - b.n : b.n - a.n;
                        return order_1 >= 0 ? a.s.localeCompare(b.s) : b.s.localeCompare(a.s);
                    });
                    return vals.map(function (v) { return v.s; }).join(", ");
                }
                case "SORTBY": {
                    var arr = isRange(args[0]) ? args[0] : [];
                    var by_1 = isRange(args[1]) ? args[1] : [];
                    var order_2 = args[2] !== void 0 ? num(args[2]) : 1;
                    var pairs = arr.map(function (id, i) {
                        var _a2, _b2, _c2, _d2, _e2, _f2;
                        return {
                            val: (_b2 = (_a2 = data.get(id)) == null ? void 0 : _a2.value) != null ? _b2 : "",
                            key: (_d2 = (_c2 = data.get(by_1[i])) == null ? void 0 : _c2.value) != null ? _d2 : "",
                            keyN: parseFloat((_f2 = (_e2 = data.get(by_1[i])) == null ? void 0 : _e2.value) != null ? _f2 : "")
                        };
                    });
                    pairs.sort(function (a, b) {
                        if (!isNaN(a.keyN) && !isNaN(b.keyN))
                            return order_2 >= 0 ? a.keyN - b.keyN : b.keyN - a.keyN;
                        return order_2 >= 0 ? a.key.localeCompare(b.key) : b.key.localeCompare(a.key);
                    });
                    return pairs.map(function (p) { return p.val; }).join(", ");
                }
                case "UNIQUE": {
                    var arr = isRange(args[0]) ? args[0] : [];
                    var seen = new Set();
                    var out = [];
                    try {
                        for (var arr_1 = __values(arr), arr_1_1 = arr_1.next(); !arr_1_1.done; arr_1_1 = arr_1.next()) {
                            var id = arr_1_1.value;
                            var v = (_pa = (_oa = data.get(id)) == null ? void 0 : _oa.value) != null ? _pa : "";
                            if (!seen.has(v.toLowerCase())) {
                                seen.add(v.toLowerCase());
                                out.push(v);
                            }
                        }
                    }
                    catch (e_9_1) { e_9 = { error: e_9_1 }; }
                    finally {
                        try {
                            if (arr_1_1 && !arr_1_1.done && (_3 = arr_1.return)) _3.call(arr_1);
                        }
                        finally { if (e_9) throw e_9.error; }
                    }
                    return out.join(", ");
                }
                case "SEQUENCE": {
                    var rows = num(args[0]);
                    var cols = args[1] !== void 0 ? num(args[1]) : 1;
                    var start = args[2] !== void 0 ? num(args[2]) : 1;
                    var step = args[3] !== void 0 ? num(args[3]) : 1;
                    var out2 = [];
                    for (var i = 0; i < rows * cols; i++)
                        out2.push(start + i * step);
                    return out2.join(", ");
                }
                case "RANDARRAY": {
                    var rows = args[0] !== void 0 ? num(args[0]) : 1;
                    var cols = args[1] !== void 0 ? num(args[1]) : 1;
                    var out3 = [];
                    for (var i = 0; i < rows * cols; i++)
                        out3.push(Math.random().toFixed(6));
                    return out3.join(", ");
                }
                case "PMT": {
                    var rate = num(args[0]), nper = num(args[1]), pv = num(args[2]);
                    var fv = args[3] !== void 0 ? num(args[3]) : 0;
                    var type = args[4] !== void 0 ? num(args[4]) : 0;
                    if (rate === 0)
                        return -(pv + fv) / nper;
                    var factor = Math.pow(1 + rate, nper);
                    return -(pv * factor + fv) * rate / ((factor - 1) * (1 + type * rate));
                }
                case "NPV": {
                    var rate_1 = num(args[0]);
                    var vals = args.slice(1).flatMap(function (a) { return nums(a); });
                    return vals.reduce(function (s, v, i) { return s + v / Math.pow(1 + rate_1, i + 1); }, 0);
                }
                case "IRR": {
                    var vals = isRange(args[0]) ? getNumValues(args[0], data) : [];
                    if (!vals.length)
                        return "#NUM!";
                    var r = args[1] !== void 0 ? num(args[1]) : 0.1;
                    if (isNaN(r))
                        r = 0.1;
                    for (var iter = 0; iter < 100; iter++) {
                        var npv = 0, dnpv = 0;
                        for (var i = 0; i < vals.length; i++) {
                            var pf = Math.pow(1 + r, i);
                            if (!isFinite(pf) || pf === 0)
                                return "#NUM!";
                            npv += vals[i] / pf;
                            dnpv -= i * vals[i] / ((1 + r) * pf);
                        }
                        if (Math.abs(npv) < 1e-10)
                            return r;
                        if (dnpv === 0)
                            return "#NUM!";
                        var nr = r - npv / dnpv;
                        if (Math.abs(nr - r) < 1e-10)
                            return nr;
                        r = nr;
                    }
                    return "#NUM!";
                }
                default:
                    this.unsupported = true;
                    return "#NAME?";
            }
        };
        return class_1;
    }());
    function computeCell(raw, data, allSheets, selfId) {
        var _a;
        if (raw == void 0)
            return { value: "", deps: [] };
        var deps = precedentsOf(raw);
        if (!raw.startsWith("="))
            return { value: (_a = groupedNumberValue(raw)) != null ? _a : raw, deps: deps };
        if (selfId && formulaReachesCell(selfId, deps, data)) {
            return { value: CIRCULAR_REFERENCE, deps: deps };
        }
        try {
            var tokens = tokenize(raw.slice(1).trim());
            var parser = new FormulaParser(tokens, data, allSheets);
            var value = String(parser.evaluate());
            return parser.unsupported ? { value: value, deps: deps, unsupported: true } : { value: value, deps: deps };
        }
        catch (error) {
            if (error instanceof Unsupported)
                return { value: "#NAME?", deps: deps, unsupported: true };
            return { value: raw, deps: deps };
        }
    }
    function savedOr(result, cell) {
        return result.unsupported && cell.value ? cell.value : result.value;
    }
    function recomputed(cell, data, allSheets, selfId) {
        var _a;
        return savedOr(computeCell((_a = cell.raw) != null ? _a : "", data, allSheets, selfId), cell);
    }
    var CIRCULAR_REFERENCE = "#REF!";
    var MAX_CACHED_PRECEDENTS = 5e5;
    var precedentCache = new Map();
    var cachedPrecedents = 0;
    function precedentsOf(raw) {
        if (!raw.startsWith("="))
            return [];
        var deps = precedentCache.get(raw);
        if (!deps) {
            deps = parseDeps(raw);
            cachedPrecedents += deps.length + 1;
            if (cachedPrecedents > MAX_CACHED_PRECEDENTS) {
                precedentCache.clear();
                cachedPrecedents = deps.length + 1;
            }
            precedentCache.set(raw, deps);
        }
        return deps;
    }
    function formulaReachesCell(cellId, deps, data) {
        var e_10, _0;
        var _a;
        var visited = new Set();
        var stack = __spreadArray([], __read(deps), false);
        while (stack.length) {
            var id = stack.pop();
            if (id === cellId)
                return true;
            if (visited.has(id))
                continue;
            visited.add(id);
            var raw = (_a = data.get(id)) == null ? void 0 : _a.raw;
            if (raw == null ? void 0 : raw.startsWith("="))
                try {
                    for (var _1 = (e_10 = void 0, __values(precedentsOf(raw))), _2 = _1.next(); !_2.done; _2 = _1.next()) {
                        var read = _2.value;
                        stack.push(read);
                    }
                }
                catch (e_10_1) { e_10 = { error: e_10_1 }; }
                finally {
                    try {
                        if (_2 && !_2.done && (_0 = _1.return)) _0.call(_1);
                    }
                    finally { if (e_10) throw e_10.error; }
                }
        }
        return false;
    }
    function calculationOrder(formulas, reads) {
        var e_11, _0;
        var order = [];
        var onCycle = new Set();
        var index = new Map();
        var low = new Map();
        var onStack = new Set();
        var stack = [];
        var next = 0;
        var _loop_2 = function (root) {
            var e_12, _1;
            if (index.has(root))
                return "continue";
            var frames = [];
            var open2 = function (id) {
                index.set(id, next);
                low.set(id, next);
                next++;
                stack.push(id);
                onStack.add(id);
                frames.push({ id: id, out: reads(id), i: 0 });
            };
            open2(root);
            while (frames.length) {
                var frame = frames[frames.length - 1];
                if (frame.i < frame.out.length) {
                    var to = frame.out[frame.i++];
                    if (!index.has(to))
                        open2(to);
                    else if (onStack.has(to))
                        low.set(frame.id, Math.min(low.get(frame.id), index.get(to)));
                    continue;
                }
                frames.pop();
                if (frames.length) {
                    var parent = frames[frames.length - 1].id;
                    low.set(parent, Math.min(low.get(parent), low.get(frame.id)));
                }
                if (low.get(frame.id) !== index.get(frame.id))
                    continue;
                var component = [];
                var member = void 0;
                do {
                    member = stack.pop();
                    onStack.delete(member);
                    component.push(member);
                    order.push(member);
                } while (member !== frame.id);
                if (component.length > 1 || frame.out.includes(frame.id)) {
                    try {
                        for (var component_1 = (e_12 = void 0, __values(component)), component_1_1 = component_1.next(); !component_1_1.done; component_1_1 = component_1.next()) {
                            var id = component_1_1.value;
                            onCycle.add(id);
                        }
                    }
                    catch (e_12_1) { e_12 = { error: e_12_1 }; }
                    finally {
                        try {
                            if (component_1_1 && !component_1_1.done && (_1 = component_1.return)) _1.call(component_1);
                        }
                        finally { if (e_12) throw e_12.error; }
                    }
                }
            }
        };
        try {
            for (var formulas_1 = __values(formulas), formulas_1_1 = formulas_1.next(); !formulas_1_1.done; formulas_1_1 = formulas_1.next()) {
                var root = formulas_1_1.value;
                _loop_2(root);
            }
        }
        catch (e_11_1) { e_11 = { error: e_11_1 }; }
        finally {
            try {
                if (formulas_1_1 && !formulas_1_1.done && (_0 = formulas_1.return)) _0.call(formulas_1);
            }
            finally { if (e_11) throw e_11.error; }
        }
        return { order: order, onCycle: onCycle };
    }
    function sheetCalculationOrder(cells, formulaIds) {
        var formulasIn = new Map();
        return calculationOrder(formulaIds, function (id) {
            var _a, _b;
            var deps = (_b = (_a = cells.get(id)) == null ? void 0 : _a.deps) != null ? _b : [];
            var out = formulasIn.get(deps);
            if (!out)
                formulasIn.set(deps, out = deps.filter(function (d) {
                    var _a2, _b2;
                    return (_b2 = (_a2 = cells.get(d)) == null ? void 0 : _a2.raw) == null ? void 0 : _b2.startsWith("=");
                }));
            return out;
        });
    }
    function relink(id, oldDeps, deps, cells) {
        var e_13, _0, e_14, _1;
        var _a, _b, _c, _d;
        if (oldDeps === deps)
            return;
        var before = new Set(oldDeps), after = new Set(deps);
        try {
            for (var before_1 = __values(before), before_1_1 = before_1.next(); !before_1_1.done; before_1_1 = before_1.next()) {
                var dep = before_1_1.value;
                var cell = after.has(dep) ? void 0 : cells.get(dep);
                if (cell)
                    cells.set(dep, __assign(__assign({}, cell), { dependents: (_a = cell.dependents) == null ? void 0 : _a.filter(function (d) { return d !== id; }) }));
            }
        }
        catch (e_13_1) { e_13 = { error: e_13_1 }; }
        finally {
            try {
                if (before_1_1 && !before_1_1.done && (_0 = before_1.return)) _0.call(before_1);
            }
            finally { if (e_13) throw e_13.error; }
        }
        try {
            for (var after_1 = __values(after), after_1_1 = after_1.next(); !after_1_1.done; after_1_1 = after_1.next()) {
                var dep = after_1_1.value;
                var cell = (_b = cells.get(dep)) != null ? _b : { id: dep, raw: "", value: "", edit: false };
                if (before.has(dep) || ((_c = cell.dependents) == null ? void 0 : _c.includes(id)))
                    continue;
                cells.set(dep, __assign(__assign({}, cell), { dependents: __spreadArray(__spreadArray([], __read((_d = cell.dependents) != null ? _d : []), false), [id], false) }));
            }
        }
        catch (e_14_1) { e_14 = { error: e_14_1 }; }
        finally {
            try {
                if (after_1_1 && !after_1_1.done && (_1 = after_1.return)) _1.call(after_1);
            }
            finally { if (e_14) throw e_14.error; }
        }
    }
    function writeCell(id, raw, cells, allSheets, more) {
        var _a, _b, _c;
        var existing = (_a = cells.get(id)) != null ? _a : { id: id, edit: false };
        var _0 = computeCell(raw, cells, allSheets, id), value = _0.value, deps = _0.deps;
        relink(id, (_b = existing.deps) != null ? _b : [], deps, cells);
        cells.set(id, __assign(__assign(__assign({}, existing), more), { dependents: (_c = cells.get(id)) == null ? void 0 : _c.dependents, raw: raw, value: value, deps: deps, edit: false }));
    }
    function propagateDeps(changedId, data, visited, allSheets) {
        measurePhaseSync("sheet:recalc", function () {
            var e_15, _0;
            try {
                for (var _1 = __values(dependentsInOrder([changedId], data, visited)), _2 = _1.next(); !_2.done; _2 = _1.next()) {
                    var id = _2.value;
                    var cell = data.get(id);
                    data.set(id, __assign(__assign({}, cell), { value: recomputed(cell, data, allSheets) }));
                }
            }
            catch (e_15_1) { e_15 = { error: e_15_1 }; }
            finally {
                try {
                    if (_2 && !_2.done && (_0 = _1.return)) _0.call(_1);
                }
                finally { if (e_15) throw e_15.error; }
            }
        });
    }
    function recalculate(changedIds, data, allSheets) {
        var changed = new Set(changedIds);
        measurePhaseSync("sheet:recalc", function () {
            var e_16, _0;
            var _a;
            try {
                for (var _1 = __values(dependentsInOrder(changed, data, new Set())), _2 = _1.next(); !_2.done; _2 = _1.next()) {
                    var id = _2.value;
                    var cell = data.get(id);
                    if (!((_a = cell.raw) == null ? void 0 : _a.startsWith("=")))
                        continue;
                    data.set(id, __assign(__assign({}, cell), { value: recomputed(cell, data, allSheets, changed.has(id) ? id : void 0) }));
                }
            }
            catch (e_16_1) { e_16 = { error: e_16_1 }; }
            finally {
                try {
                    if (_2 && !_2.done && (_0 = _1.return)) _0.call(_1);
                }
                finally { if (e_16) throw e_16.error; }
            }
            settleOffsets(data, allSheets);
        });
    }
    var readsByOffset = function (raw) { return raw.startsWith("=") && /\bOFFSET\s*\(/i.test(raw); };
    function settleOffsets(data, allSheets) {
        var e_17, _0, e_18, _1;
        var ids = [];
        try {
            for (var data_1 = __values(data), data_1_1 = data_1.next(); !data_1_1.done; data_1_1 = data_1.next()) {
                var _2 = __read(data_1_1.value, 2), id = _2[0], raw = _2[1].raw;
                if (raw && readsByOffset(raw))
                    ids.push(id);
            }
        }
        catch (e_17_1) { e_17 = { error: e_17_1 }; }
        finally {
            try {
                if (data_1_1 && !data_1_1.done && (_0 = data_1.return)) _0.call(data_1);
            }
            finally { if (e_17) throw e_17.error; }
        }
        for (var round = 0, isSettled = false; !isSettled && round <= ids.length && round < 100; round++) {
            isSettled = true;
            try {
                for (var ids_1 = (e_18 = void 0, __values(ids)), ids_1_1 = ids_1.next(); !ids_1_1.done; ids_1_1 = ids_1.next()) {
                    var id = ids_1_1.value;
                    var cell = data.get(id);
                    var value = recomputed(cell, data, allSheets, cell.value === CIRCULAR_REFERENCE ? id : void 0);
                    if (value === cell.value)
                        continue;
                    data.set(id, __assign(__assign({}, cell), { value: value }));
                    propagateDeps(id, data, new Set([id]), allSheets);
                    isSettled = false;
                }
            }
            catch (e_18_1) { e_18 = { error: e_18_1 }; }
            finally {
                try {
                    if (ids_1_1 && !ids_1_1.done && (_1 = ids_1.return)) _1.call(ids_1);
                }
                finally { if (e_18) throw e_18.error; }
            }
        }
    }
    function dependentsInOrder(changedIds, data, visited) {
        var e_19, _0;
        var _a, _b, _c;
        var finished = [];
        try {
            for (var changedIds_1 = __values(changedIds), changedIds_1_1 = changedIds_1.next(); !changedIds_1_1.done; changedIds_1_1 = changedIds_1.next()) {
                var start = changedIds_1_1.value;
                var isIncluded = !visited.has(start);
                visited.add(start);
                var frames = [{ id: start, readBy: (_b = (_a = data.get(start)) == null ? void 0 : _a.dependents) != null ? _b : [], i: 0, isIncluded: isIncluded }];
                while (frames.length) {
                    var frame = frames[frames.length - 1];
                    if (frame.i === frame.readBy.length) {
                        frames.pop();
                        if (frame.isIncluded)
                            finished.push(frame.id);
                        continue;
                    }
                    var id = frame.readBy[frame.i++];
                    if (visited.has(id))
                        continue;
                    visited.add(id);
                    var cell = data.get(id);
                    if (cell)
                        frames.push({ id: id, readBy: (_c = cell.dependents) != null ? _c : [], i: 0, isIncluded: true });
                }
            }
        }
        catch (e_19_1) { e_19 = { error: e_19_1 }; }
        finally {
            try {
                if (changedIds_1_1 && !changedIds_1_1.done && (_0 = changedIds_1.return)) _0.call(changedIds_1);
            }
            finally { if (e_19) throw e_19.error; }
        }
        return finished.reverse();
    }
    var VOLATILE = /\b(RAND|RANDBETWEEN|RANDARRAY|NOW)\s*\(/i;
    var isFormula = function (cell) {
        var _a;
        return !!((_a = cell == null ? void 0 : cell.raw) == null ? void 0 : _a.startsWith("="));
    };
    var readsAnotherSheet = function (cell) { return cell.raw.includes("!") && crossSheetReferences(cell.raw).length > 0; };
    function dependentsOf(cells, formulaIds) {
        var e_20, _0, e_21, _1, e_22, _2;
        var order = new Map();
        var readersByRaw = new Map();
        formulaIds.forEach(function (id, i) {
            order.set(id, i);
            var raw = cells.get(id).raw;
            var readers = readersByRaw.get(raw);
            if (readers)
                readers.push(id);
            else
                readersByRaw.set(raw, [id]);
        });
        var dependents = new Map();
        var several = new Map();
        try {
            for (var readersByRaw_1 = __values(readersByRaw), readersByRaw_1_1 = readersByRaw_1.next(); !readersByRaw_1_1.done; readersByRaw_1_1 = readersByRaw_1.next()) {
                var _3 = __read(readersByRaw_1_1.value, 2), raw = _3[0], readers = _3[1];
                try {
                    for (var _4 = (e_21 = void 0, __values(precedentsOf(raw))), _5 = _4.next(); !_5.done; _5 = _4.next()) {
                        var depId = _5.value;
                        var first = dependents.get(depId);
                        if (!first) {
                            dependents.set(depId, readers);
                            continue;
                        }
                        var lists = several.get(depId);
                        if (lists)
                            lists.push(readers);
                        else
                            several.set(depId, [first, readers]);
                    }
                }
                catch (e_21_1) { e_21 = { error: e_21_1 }; }
                finally {
                    try {
                        if (_5 && !_5.done && (_1 = _4.return)) _1.call(_4);
                    }
                    finally { if (e_21) throw e_21.error; }
                }
            }
        }
        catch (e_20_1) { e_20 = { error: e_20_1 }; }
        finally {
            try {
                if (readersByRaw_1_1 && !readersByRaw_1_1.done && (_0 = readersByRaw_1.return)) _0.call(readersByRaw_1);
            }
            finally { if (e_20) throw e_20.error; }
        }
        try {
            for (var several_1 = __values(several), several_1_1 = several_1.next(); !several_1_1.done; several_1_1 = several_1.next()) {
                var _6 = __read(several_1_1.value, 2), depId = _6[0], lists = _6[1];
                dependents.set(depId, lists.flat().sort(function (a, b) { return order.get(a) - order.get(b); }));
            }
        }
        catch (e_22_1) { e_22 = { error: e_22_1 }; }
        finally {
            try {
                if (several_1_1 && !several_1_1.done && (_2 = several_1.return)) _2.call(several_1);
            }
            finally { if (e_22) throw e_22.error; }
        }
        return dependents;
    }
    function linkFormulas(cells) {
        var e_23, _0, e_24, _1, e_25, _2;
        var _a, _b, _c, _d;
        var formulaIds = [];
        try {
            for (var cells_3 = __values(cells), cells_3_1 = cells_3.next(); !cells_3_1.done; cells_3_1 = cells_3.next()) {
                var _3 = __read(cells_3_1.value, 2), id = _3[0], cell = _3[1];
                if (isFormula(cell))
                    formulaIds.push(id);
            }
        }
        catch (e_23_1) { e_23 = { error: e_23_1 }; }
        finally {
            try {
                if (cells_3_1 && !cells_3_1.done && (_0 = cells_3.return)) _0.call(cells_3);
            }
            finally { if (e_23) throw e_23.error; }
        }
        var dependents = dependentsOf(cells, formulaIds);
        try {
            for (var cells_4 = __values(cells), cells_4_1 = cells_4.next(); !cells_4_1.done; cells_4_1 = cells_4.next()) {
                var _4 = __read(cells_4_1.value, 2), id = _4[0], cell = _4[1];
                var deps = precedentsOf((_a = cell.raw) != null ? _a : "");
                var readBy = (_b = dependents.get(id)) != null ? _b : [];
                if (!deps.length && !readBy.length && !((_c = cell.deps) == null ? void 0 : _c.length) && !((_d = cell.dependents) == null ? void 0 : _d.length))
                    continue;
                cells.set(id, __assign(__assign({}, cell), { deps: deps, dependents: readBy }));
            }
        }
        catch (e_24_1) { e_24 = { error: e_24_1 }; }
        finally {
            try {
                if (cells_4_1 && !cells_4_1.done && (_1 = cells_4.return)) _1.call(cells_4);
            }
            finally { if (e_24) throw e_24.error; }
        }
        try {
            for (var dependents_1 = __values(dependents), dependents_1_1 = dependents_1.next(); !dependents_1_1.done; dependents_1_1 = dependents_1.next()) {
                var _5 = __read(dependents_1_1.value, 2), id = _5[0], readBy = _5[1];
                if (!cells.has(id))
                    cells.set(id, { id: id, raw: "", value: "", edit: false, dependents: readBy });
            }
        }
        catch (e_25_1) { e_25 = { error: e_25_1 }; }
        finally {
            try {
                if (dependents_1_1 && !dependents_1_1.done && (_2 = dependents_1.return)) _2.call(dependents_1);
            }
            finally { if (e_25) throw e_25.error; }
        }
        return formulaIds;
    }
    function calculateSheet(cells, formulaIds, allSheets) {
        var _0 = sheetCalculationOrder(cells, formulaIds), order = _0.order, onCycle = _0.onCycle;
        calculate(order.map(function (id) { return ({ cells: cells, id: id, isCircular: onCycle.has(id) }); }), allSheets);
    }
    function calculateWorkbook(sheets2, onlyAcrossSheets) {
        var e_26, _0;
        if (onlyAcrossSheets === void 0) { onlyAcrossSheets = false; }
        var nodes = sheets2.map(function () { return new Map(); });
        sheets2.forEach(function (_0, i) {
            var e_27, _1;
            var data = _0.data;
            try {
                for (var data_2 = __values(data), data_2_1 = data_2.next(); !data_2_1.done; data_2_1 = data_2.next()) {
                    var _2 = __read(data_2_1.value, 2), id = _2[0], cell = _2[1];
                    if (isFormula(cell))
                        nodes[i].set(id, { cells: data, id: id, isCircular: false });
                }
            }
            catch (e_27_1) { e_27 = { error: e_27_1 }; }
            finally {
                try {
                    if (data_2_1 && !data_2_1.done && (_1 = data_2.return)) _1.call(data_2);
                }
                finally { if (e_27) throw e_27.error; }
            }
        });
        var sheetIndex = new Map();
        sheets2.forEach(function (_0, i) {
            var name = _0.name;
            if (!sheetIndex.has(name.toLowerCase()))
                sheetIndex.set(name.toLowerCase(), i);
        });
        var known = sheets2.map(function () { return new Map(); });
        var reads = new Map();
        var readsOf = function (node, i) {
            var e_28, _0;
            var _a, _b;
            var raw = node.cells.get(node.id).raw;
            var out = known[i].get(raw);
            if (!out) {
                out = precedentsOf(raw).flatMap(function (id) {
                    var _a2;
                    return (_a2 = nodes[i].get(id)) != null ? _a2 : [];
                });
                try {
                    for (var _1 = __values(crossSheetReferences(raw)), _2 = _1.next(); !_2.done; _2 = _1.next()) {
                        var _3 = _2.value, sheet = _3.sheet, id = _3.id;
                        var other = (_b = nodes[(_a = sheetIndex.get(sheet.toLowerCase())) != null ? _a : -1]) == null ? void 0 : _b.get(id);
                        if (other)
                            out.push(other);
                    }
                }
                catch (e_28_1) { e_28 = { error: e_28_1 }; }
                finally {
                    try {
                        if (_2 && !_2.done && (_0 = _1.return)) _0.call(_1);
                    }
                    finally { if (e_28) throw e_28.error; }
                }
                known[i].set(raw, out);
            }
            return out;
        };
        nodes.forEach(function (sheet, i) { return sheet.forEach(function (node) { return reads.set(node, readsOf(node, i)); }); });
        var _1 = calculationOrder(reads.keys(), function (node) { return reads.get(node); }), order = _1.order, onCycle = _1.onCycle;
        try {
            for (var onCycle_1 = __values(onCycle), onCycle_1_1 = onCycle_1.next(); !onCycle_1_1.done; onCycle_1_1 = onCycle_1.next()) {
                var node = onCycle_1_1.value;
                node.isCircular = true;
            }
        }
        catch (e_26_1) { e_26 = { error: e_26_1 }; }
        finally {
            try {
                if (onCycle_1_1 && !onCycle_1_1.done && (_0 = onCycle_1.return)) _0.call(onCycle_1);
            }
            finally { if (e_26) throw e_26.error; }
        }
        if (!onlyAcrossSheets)
            return calculate(order, sheets2);
        var changed = new Set();
        calculate(order, sheets2, function (node) { return readsAnotherSheet(node.cells.get(node.id)) || reads.get(node).some(function (read) { return changed.has(read); }); }, function (node) { return changed.add(node); });
    }
    function calculate(order, allSheets, isWanted, onChange) {
        var e_29, _0, e_30, _1;
        var set = function (node, value) {
            var cell = node.cells.get(node.id);
            if (value === cell.value)
                return false;
            node.cells.set(node.id, __assign(__assign({}, cell), { value: value }));
            onChange == null ? void 0 : onChange(node);
            return true;
        };
        var known = new Map();
        var withOffsets = new Set();
        try {
            for (var order_3 = __values(order), order_3_1 = order_3.next(); !order_3_1.done; order_3_1 = order_3.next()) {
                var node = order_3_1.value;
                if (isWanted && !isWanted(node))
                    continue;
                var cell = node.cells.get(node.id), raw = cell.raw;
                if (node.isCircular) {
                    set(node, CIRCULAR_REFERENCE);
                    continue;
                }
                var isOffset = readsByOffset(raw);
                if (isOffset)
                    withOffsets.add(node.cells);
                var values = known.get(node.cells);
                if (!values)
                    known.set(node.cells, values = new Map());
                var value = values.get(raw);
                if (value === void 0) {
                    var result = computeCell(raw, node.cells, allSheets);
                    value = savedOr(result, cell);
                    if (!result.unsupported && !isOffset && !VOLATILE.test(raw))
                        values.set(raw, value);
                }
                set(node, value);
            }
        }
        catch (e_29_1) { e_29 = { error: e_29_1 }; }
        finally {
            try {
                if (order_3_1 && !order_3_1.done && (_0 = order_3.return)) _0.call(order_3);
            }
            finally { if (e_29) throw e_29.error; }
        }
        try {
            for (var withOffsets_1 = __values(withOffsets), withOffsets_1_1 = withOffsets_1.next(); !withOffsets_1_1.done; withOffsets_1_1 = withOffsets_1.next()) {
                var cells = withOffsets_1_1.value;
                settleOffsets(cells, allSheets);
            }
        }
        catch (e_30_1) { e_30 = { error: e_30_1 }; }
        finally {
            try {
                if (withOffsets_1_1 && !withOffsets_1_1.done && (_1 = withOffsets_1.return)) _1.call(withOffsets_1);
            }
            finally { if (e_30) throw e_30.error; }
        }
    }
    function prepare(map) {
        var e_31, _0;
        try {
            for (var map_1 = __values(map), map_1_1 = map_1.next(); !map_1_1.done; map_1_1 = map_1.next()) {
                var _1 = __read(map_1_1.value, 2), id = _1[0], cell = _1[1];
                var raw = cell.raw || "";
                if (raw.startsWith("="))
                    continue;
                var value = computeCell(raw, map).value;
                if (value !== cell.value)
                    map.set(id, __assign(__assign({}, cell), { value: value }));
            }
        }
        catch (e_31_1) { e_31 = { error: e_31_1 }; }
        finally {
            try {
                if (map_1_1 && !map_1_1.done && (_0 = map_1.return)) _0.call(map_1);
            }
            finally { if (e_31) throw e_31.error; }
        }
        return linkFormulas(map);
    }
    function evaluateSheets(sheets2) {
        var formulas, sheets2_1, sheets2_1_1, data, e_32_1, i;
        var e_32, _0;
        return __generator(this, function (_1) {
            switch (_1.label) {
                case 0:
                    formulas = [];
                    _1.label = 1;
                case 1:
                    _1.trys.push([1, 6, 7, 8]);
                    sheets2_1 = __values(sheets2), sheets2_1_1 = sheets2_1.next();
                    _1.label = 2;
                case 2:
                    if (!!sheets2_1_1.done) return [3, 5];
                    data = sheets2_1_1.value.data;
                    formulas.push(prepare(data));
                    return [4];
                case 3:
                    _1.sent();
                    _1.label = 4;
                case 4:
                    sheets2_1_1 = sheets2_1.next();
                    return [3, 2];
                case 5: return [3, 8];
                case 6:
                    e_32_1 = _1.sent();
                    e_32 = { error: e_32_1 };
                    return [3, 8];
                case 7:
                    try {
                        if (sheets2_1_1 && !sheets2_1_1.done && (_0 = sheets2_1.return)) _0.call(sheets2_1);
                    }
                    finally { if (e_32) throw e_32.error; }
                    return [7];
                case 8:
                    if (sheets2.some(function (_0, i) {
                        var data = _0.data;
                        return formulas[i].some(function (id) { return data.get(id).raw.includes("!"); });
                    })) {
                        calculateWorkbook(sheets2);
                        return [2];
                    }
                    i = 0;
                    _1.label = 9;
                case 9:
                    if (!(i < sheets2.length)) return [3, 12];
                    calculateSheet(sheets2[i].data, formulas[i], sheets2);
                    return [4];
                case 10:
                    _1.sent();
                    _1.label = 11;
                case 11:
                    i++;
                    return [3, 9];
                case 12: return [2];
            }
        });
    }
    var sheets = [];
    function noting(change) {
        var written = sheets.map(function () { return new Set(); });
        sheets.forEach(function (_0, i) {
            var data = _0.data;
            data.set = function (id, cell) {
                written[i].add(id);
                return Map.prototype.set.call(this, id, cell);
            };
        });
        try {
            change();
        }
        finally {
            sheets.forEach(function (_0) {
                var data = _0.data;
                delete data.set;
            });
        }
        return written;
    }
    var unsupported = new Map();
    function isUnsupported(raw) {
        if (!raw.startsWith("="))
            return false;
        var known = unsupported.get(raw);
        if (known === void 0)
            unsupported.set(raw, known = !!computeCell(raw, new Map()).unsupported);
        return known;
    }
    function uncalculated(_0) {
        var e_33, _1, e_34, _2, e_35, _3;
        var data = _0.data;
        var _a, _b;
        var found = new Set();
        try {
            for (var data_3 = __values(data), data_3_1 = data_3.next(); !data_3_1.done; data_3_1 = data_3.next()) {
                var _4 = __read(data_3_1.value, 2), id = _4[0], raw = _4[1].raw;
                if (raw && isUnsupported(raw))
                    found.add(id);
            }
        }
        catch (e_33_1) { e_33 = { error: e_33_1 }; }
        finally {
            try {
                if (data_3_1 && !data_3_1.done && (_1 = data_3.return)) _1.call(data_3);
            }
            finally { if (e_33) throw e_33.error; }
        }
        try {
            for (var found_1 = __values(found), found_1_1 = found_1.next(); !found_1_1.done; found_1_1 = found_1.next()) {
                var id = found_1_1.value;
                try {
                    for (var _5 = (e_35 = void 0, __values((_b = (_a = data.get(id)) == null ? void 0 : _a.dependents) != null ? _b : [])), _6 = _5.next(); !_6.done; _6 = _5.next()) {
                        var reader = _6.value;
                        found.add(reader);
                    }
                }
                catch (e_35_1) { e_35 = { error: e_35_1 }; }
                finally {
                    try {
                        if (_6 && !_6.done && (_3 = _5.return)) _3.call(_5);
                    }
                    finally { if (e_35) throw e_35.error; }
                }
            }
        }
        catch (e_34_1) { e_34 = { error: e_34_1 }; }
        finally {
            try {
                if (found_1_1 && !found_1_1.done && (_2 = found_1.return)) _2.call(found_1);
            }
            finally { if (e_34) throw e_34.error; }
        }
        return Array.from(found);
    }
    function report(values) {
        var result = { values: values, uncalculated: sheets.map(uncalculated) };
        return JSON.stringify(result);
    }
    function open(request) {
        var e_36, _0;
        var opened = JSON.parse(request).sheets;
        sheets = opened.map(function (_0) {
            var name = _0.name, cells = _0.cells;
            return ({
                name: name,
                data: new Map(Object.keys(cells).map(function (id) {
                    var cell = { id: id, raw: cells[id][0], value: cells[id][1], edit: false };
                    return [id, cell];
                }))
            });
        });
        try {
            for (var _1 = __values(evaluateSheets(sheets)), _2 = _1.next(); !_2.done; _2 = _1.next()) {
                var _ = _2.value;
            }
        }
        catch (e_36_1) { e_36 = { error: e_36_1 }; }
        finally {
            try {
                if (_2 && !_2.done && (_0 = _1.return)) _0.call(_1);
            }
            finally { if (e_36) throw e_36.error; }
        }
        return report(sheets.map(function (_0, i) {
            var e_37, _1;
            var data = _0.data;
            var _a, _b, _c;
            var values = {};
            try {
                for (var data_4 = __values(data), data_4_1 = data_4.next(); !data_4_1.done; data_4_1 = data_4.next()) {
                    var _2 = __read(data_4_1.value, 2), id = _2[0], cell = _2[1];
                    var value = (_a = cell.value) != null ? _a : "";
                    if (value !== ((_c = (_b = opened[i].cells[id]) == null ? void 0 : _b[1]) != null ? _c : ""))
                        values[id] = value;
                }
            }
            catch (e_37_1) { e_37 = { error: e_37_1 }; }
            finally {
                try {
                    if (data_4_1 && !data_4_1.done && (_1 = data_4.return)) _1.call(data_4);
                }
                finally { if (e_37) throw e_37.error; }
            }
            return values;
        }));
    }
    function edit(request) {
        var edits = JSON.parse(request);
        var written = noting(function () {
            edits.forEach(function (cells, i) {
                var e_38, _0;
                if (!sheets[i])
                    return;
                var data = sheets[i].data, ids = Object.keys(cells);
                try {
                    for (var ids_2 = __values(ids), ids_2_1 = ids_2.next(); !ids_2_1.done; ids_2_1 = ids_2.next()) {
                        var id = ids_2_1.value;
                        var change = cells[id];
                        var _1 = __read(typeof change === "string" ? [change, ""] : change, 2), raw = _1[0], saved = _1[1];
                        writeCell(id, raw, data, sheets);
                        if (saved && isUnsupported(raw))
                            data.set(id, __assign(__assign({}, data.get(id)), { value: saved }));
                    }
                }
                catch (e_38_1) { e_38 = { error: e_38_1 }; }
                finally {
                    try {
                        if (ids_2_1 && !ids_2_1.done && (_0 = ids_2.return)) _0.call(ids_2);
                    }
                    finally { if (e_38) throw e_38.error; }
                }
                recalculate(ids, data, sheets);
            });
            if (sheets.length > 1)
                calculateWorkbook(sheets, true);
        });
        return report(sheets.map(function (_0, i) {
            var data = _0.data;
            var values = {};
            written[i].forEach(function (id) {
                var _a, _b;
                values[id] = (_b = (_a = data.get(id)) == null ? void 0 : _a.value) != null ? _b : "";
            });
            return values;
        }));
    }
    return __toCommonJS(phoneEngine_exports);
})();

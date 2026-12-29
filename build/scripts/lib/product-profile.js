/**
 * SPDX-FileCopyrightText: 2026 Euro-Office contributors
 * SPDX-License-Identifier: AGPL-3.0-only
 */

'use strict';

const PRODUCT_PROFILE = (process.env.PRODUCT_PROFILE || 'full').trim().toLowerCase();

const OFFICE_SUITE_EDITORS = new Set([
    'documenteditor',
    'spreadsheeteditor',
    'presentationeditor',
    'pdfeditor',
]);

function isWordOnly() {
    return PRODUCT_PROFILE === 'word-only';
}

function isOfficeSuite() {
    return PRODUCT_PROFILE === 'office-suite';
}

function filterEditors(editors) {
    if (isWordOnly()) {
        return editors.filter(entry => (typeof entry === 'string' ? entry : entry.dir) === 'documenteditor');
    }
    if (isOfficeSuite()) {
        return editors.filter(entry => OFFICE_SUITE_EDITORS.has(typeof entry === 'string' ? entry : entry.dir));
    }
    return editors;
}

function filterEditorSubpaths(dirs) {
    if (isWordOnly()) {
        return dirs.filter(entry =>
            (entry.editor === 'documenteditor' && entry.subpath === 'main') ||
            entry.editor === 'common'
        );
    }
    if (isOfficeSuite()) {
        return dirs.filter(entry =>
            (OFFICE_SUITE_EDITORS.has(entry.editor) && entry.subpath === 'main') ||
            entry.editor === 'common'
        );
    }
    return dirs;
}

function includeForms() {
    return !isWordOnly() && !isOfficeSuite();
}

function includeReporter() {
    return !isWordOnly();
}

module.exports = {
    PRODUCT_PROFILE,
    isWordOnly,
    isOfficeSuite,
    filterEditors,
    filterEditorSubpaths,
    includeForms,
    includeReporter,
};

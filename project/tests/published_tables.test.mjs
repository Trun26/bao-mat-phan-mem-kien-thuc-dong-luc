import test from 'node:test';import assert from 'node:assert/strict';import fs from 'node:fs/promises';import {parse} from 'csv-parse/sync';
import {loadPublishedTables,validatePublishedTables} from '../lib/published_tables.mjs';
const root=new URL('../',import.meta.url);
test('Published tables: all four tables catalogued, source anchors verified, taxonomy matches B1',async()=>{
 const a=parse(await fs.readFile(new URL('data/assal/table_b1_mentions.csv',root)),{columns:true}),c=await loadPublishedTables(a);assert.equal(c.published_table_inventory.length,4);assert.equal(c.taxonomy.rows.length,12);assert.equal(c.motivations.rows.length,21);assert.ok(c.source_anchors_checked);assert.equal(c.taxonomy.rows.filter(r=>r.within_sdlc).length,6);assert.equal(c.taxonomy.rows.filter(r=>r.external_source).length,4);
});
test('Published codes: cannot silently turn unreported frequencies into zero or move a code to a wrong source page',async()=>{
 const a=parse(await fs.readFile(new URL('data/assal/table_b1_mentions.csv',root)),{columns:true}),c=await loadPublishedTables(a),text=await fs.readFile(new URL('sources/assal/paper_extracted.txt',root),'utf8');const invented=structuredClone(c);invented.motivations.rows[0].participant_frequency=0;assert.throws(()=>validatePublishedTables(invented,a,text));const moved=structuredClone(c);moved.motivations.rows[0].pdf_page=1;assert.throws(()=>validatePublishedTables(moved,a,text));
});

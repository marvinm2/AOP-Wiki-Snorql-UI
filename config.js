window.SNORQL_CONFIG = {
    endpoint: "https://aopwiki.rdf.bigcat-bioinformatics.org/sparql",
    examplesRepo: "https://github.com/marvinm2/AOP-Wiki-Queries",
    examplesBranch: "main",
    // Examples come from the index that AOP-Wiki-Queries publishes on its examples-index
    // branch: .ttl examples with permanent identifiers (AOPQnnn) and versions.
    examplesFormat: "index",
    examplesIndexUrl: "",
    defaultGraph: "",
    title: "AOP-Wiki RDF Explorer",
    poweredByLink: "https://aopwiki.org",
    poweredByLabel: "AOP-Wiki",
    showLiteralType: false,
    renderers: {
        enableSVGRenderer: false,
        enableSMILESRenderer: true
    },
    // Optional navbar linkout buttons, rendered in array order by linkouts.js.
    // Keep the live default EMPTY so existing deployments render unchanged.
    // Each entry: { label, url, authors?, icon? }
    //   label   - button text (shown as plain text; HTML is escaped)
    //   url     - http/https/mailto only; other schemes (javascript:/data:) are rejected
    //   authors - optional; used as the accessible name (aria-label/title) when present
    //   icon    - optional Bootstrap-3 glyphicon suffix, e.g. "book" -> glyphicon-book
    //             (allowlisted to [a-z0-9-]; invalid suffixes are dropped)
    // SECURITY: this array is untrusted input — do not remove the escaping or
    // the URL scheme allowlist in assets/js/linkouts.js. See FORK.md.
    // Example:
    //   linkouts: [
    //     { label: "Tutorial", url: "https://example.org/tutorial", icon: "book" },
    //     { label: "Credits",  url: "https://example.org/about", authors: "Jane Doe et al." }
    //   ],
    // Branding (applied by the engine's branding.js; colours are in theme.css).
    logo: { src: "assets/images/AOP-Wiki RDF logo horizontal UM.png", alt: "AOP-Wiki RDF", height: 55 },
    favicon: "assets/images/AOP_flavico_UM.png",
    endpointLabel: "SPARQL Endpoint",
    metaDescription: "Explore AOP-Wiki RDF data with SPARQL",
    metaAuthor: "Marvin Martens",
    // Line under the endpoint box with the loaded AOP-Wiki RDF release (engine 1.8.0+,
    // dataversion.js), linked to the AOPWikiRDF commit that built it. The dataset is named
    // by IRI: the VoID has several void:Dataset nodes and only this one has pav:version.
    dataVersion: {
        query: 'PREFIX pav: <http://purl.org/pav/>\n' +
            'SELECT ?version ?date ?commit WHERE {\n' +
            '  GRAPH <http://aopwiki.org/void> {\n' +
            '    <https://aopwiki.rdf.bigcat-bioinformatics.org/AOPWikiRDF> pav:version ?version .\n' +
            '    OPTIONAL { <https://aopwiki.rdf.bigcat-bioinformatics.org/AOPWikiRDF> pav:createdOn ?date }\n' +
            '    OPTIONAL { <https://aopwiki.rdf.bigcat-bioinformatics.org/AOPWikiRDF> pav:createdWith ?commit }\n' +
            '  }\n' +
            '} LIMIT 1',
        var: "version",
        label: "Data version",
        urlVar: "commit"
    },
    // Two footer rows: the project line, then the registries that list AOP-Wiki RDF.
    footer: [
        [
            { label: "AOP-Wiki", url: "https://aopwiki.org" }, " | ",
            { label: "AOP-Wiki RDF", url: "https://aopwiki.rdf.bigcat-bioinformatics.org/sparql" }, " | ",
            { label: "GitHub", url: "https://github.com/marvinm2/AOP-Wiki-Snorql-UI" },
            " \u2014 doi:", { label: "10.1089/aivt.2021.0010", url: "https://doi.org/10.1089/aivt.2021.0010" },
            " \u2014 ", { label: "UI: GPL-3.0", url: "https://www.gnu.org/licenses/gpl-3.0.html", title: "UI source code licence" },
            " \u2014 ", { label: "Data: CC-BY-SA 4.0", url: "https://creativecommons.org/licenses/by-sa/4.0/", title: "AOP-Wiki RDF dataset licence" },
            " \u2014 ", { image: "assets/images/Logo-TGX.png", url: "https://www.maastrichtuniversity.nl/research/translational-genomics", alt: "TGX", height: 25 }
        ],
        [
            "Listed in: ",
            { label: "YummyData", url: "https://yummydata.org/endpoint/142", title: "Daily endpoint checks and scores" }, " \u00b7 ",
            { label: "KG-Registry", url: "https://kghub.org/kg-registry/resource/aopwiki-rdf/aopwiki-rdf.html" }, " \u00b7 ",
            { label: "bio.tools", url: "https://bio.tools/aop-wiki_rdf" }, " \u00b7 ",
            { label: "VHP4Safety", url: "https://cloud.vhp4safety.nl/service/aopwiki.html", title: "VHP4Safety cloud catalogue" }
        ]
    ],
    linkouts: [
        { label: "API", url: "/api/docs", icon: "cloud" },
        { label: "Dashboard", url: "https://aopwiki-dashboard.vhp4safety.nl", icon: "stats" },
        { label: "Schema", url: "https://github.com/marvinm2/AOPWikiRDF/blob/master/docs/schema.md", icon: "book" }
    ],
    // AOPO terms by name: AOPO:adverse_outcome_pathway is sent as AOPO:0000062
    // (engine labelnames.js, FORK.md "Term names"). The names are the labels the endpoint has.
    labelPrefixes: {
        AOPO: {
            namespace: "http://purl.obolibrary.org/obo/AOPO_",
            idPattern: "^\\d{7}$",
            query: 'SELECT ?term ?label ?short WHERE {\n' +
                '  ?term <http://www.w3.org/2000/01/rdf-schema#label> ?label .\n' +
                '  OPTIONAL { ?term <http://www.geneontology.org/formats/oboInOwl#shorthand> ?short }\n' +
                '  FILTER(STRSTARTS(STR(?term), "http://purl.obolibrary.org/obo/AOPO_"))\n' +
                '}'
        }
    },
    namespaces: {
        // Standard RDF prefixes
        rdf: "http://www.w3.org/1999/02/22-rdf-syntax-ns#",
        rdfs: "http://www.w3.org/2000/01/rdf-schema#",
        owl: "http://www.w3.org/2002/07/owl#",
        xsd: "http://www.w3.org/2001/XMLSchema#",
        dc: "http://purl.org/dc/elements/1.1/",
        dcterms: "http://purl.org/dc/terms/",
        foaf: "http://xmlns.com/foaf/0.1/",

        // AOP-Wiki specific prefixes
        aop: "https://identifiers.org/aop/",
        "aop.events": "https://identifiers.org/aop.events/",
        "aop.relationships": "https://identifiers.org/aop.relationships/",
        "aop.stressor": "https://identifiers.org/aop.stressor/",
        aopo: "http://aopkb.org/aop_ontology#",
        AOPO: "http://purl.obolibrary.org/obo/AOPO_",

        // Chemical identifiers
        cas: "https://identifiers.org/cas/",
        chebi: "https://identifiers.org/chebi/CHEBI:",
        inchikey: "https://identifiers.org/inchikey/",
        "chembl.compound": "https://identifiers.org/chembl.compound/",
        "pubchem.compound": "https://identifiers.org/pubchem.compound/",
        drugbank: "https://identifiers.org/drugbank/",
        "kegg.compound": "https://identifiers.org/kegg.compound/",
        lipidmaps: "https://identifiers.org/lipidmaps/",
        hmdb: "https://identifiers.org/hmdb/",
        chemspider: "https://identifiers.org/chemspider/",

        // Biological ontologies
        go: "http://purl.obolibrary.org/obo/GO_",
        pato: "http://purl.obolibrary.org/obo/PATO_",
        cl: "http://purl.obolibrary.org/obo/CL_",
        uberon: "http://purl.obolibrary.org/obo/UBERON_",
        hp: "http://purl.obolibrary.org/obo/HP_",
        mp: "http://purl.obolibrary.org/obo/MP_",
        mi: "http://purl.obolibrary.org/obo/MI_",
        pco: "http://purl.obolibrary.org/obo/PCO_",
        nbo: "http://purl.obolibrary.org/obo/NBO_",
        vt: "http://purl.obolibrary.org/obo/VT_",
        pr: "http://purl.obolibrary.org/obo/PR_",
        chebio: "http://purl.obolibrary.org/obo/CHEBI_",
        mmo: "http://purl.obolibrary.org/obo/MMO_",

        // Gene and protein identifiers
        hgnc: "https://identifiers.org/hgnc/",
        ncbigene: "https://identifiers.org/ncbigene/",
        uniprot: "https://identifiers.org/uniprot/",
        ensembl: "https://identifiers.org/ensembl/",

        // Taxonomic and reference
        ncbitaxon: "http://purl.bioontology.org/ontology/NCBITAXON/",
        wikidata: "https://identifiers.org/wikidata/",

        // Other ontologies and vocabularies
        fma: "http://purl.org/sig/ont/fma/fma",
        cheminf: "http://semanticscience.org/resource/CHEMINF_",
        ncit: "http://ncicb.nci.nih.gov/xml/owl/EVS/Thesaurus.owl#",
        comptox: "https://comptox.epa.gov/dashboard/",
        edam: "http://edamontology.org/",

        // Metadata and provenance
        "void": "http://rdfs.org/ns/void#",
        pav: "http://purl.org/pav/",
        dcat: "http://www.w3.org/ns/dcat#",

        // Wikidata prefixes
        wd: "http://www.wikidata.org/entity/",
        wds: "http://www.wikidata.org/entity/statement/",
        wdv: "http://www.wikidata.org/value/",
        wdt: "http://www.wikidata.org/prop/direct/",
        wikibase: "http://wikiba.se/ontology#",
        p: "http://www.wikidata.org/prop/",
        ps: "http://www.wikidata.org/prop/statement/",
        pq: "http://www.wikidata.org/prop/qualifier/",
        bd: "http://www.bigdata.com/rdf#"
    },
    autocompleteTypes: {
        aop: {
            sparql: 'PREFIX aopo: <http://aopkb.org/aop_ontology#>\n' +
                'PREFIX dc: <http://purl.org/dc/elements/1.1/>\n' +
                'PREFIX xsd: <http://www.w3.org/2001/XMLSchema#>\n' +
                'SELECT DISTINCT (REPLACE(STR(?aop), "^.*/aop/", "") AS ?id) (str(?title) as ?name)\n' +
                'WHERE { ?aop a aopo:AdverseOutcomePathway ; dc:title ?title . }\n' +
                'ORDER BY xsd:integer(?id)',
            valueField: 'id',
            labelField: 'name',
            placeholder: 'Type AOP ID or title...'
        },
        keyEvent: {
            sparql: 'PREFIX aopo: <http://aopkb.org/aop_ontology#>\n' +
                'PREFIX dc: <http://purl.org/dc/elements/1.1/>\n' +
                'PREFIX xsd: <http://www.w3.org/2001/XMLSchema#>\n' +
                'SELECT DISTINCT (REPLACE(STR(?ke), "^.*/aop.events/", "") AS ?id) (str(?title) as ?name)\n' +
                'WHERE { ?ke a aopo:KeyEvent ; dc:title ?title . }\n' +
                'ORDER BY xsd:integer(?id)',
            valueField: 'id',
            labelField: 'name',
            placeholder: 'Type Key Event ID or title...'
        },
        stressor: {
            sparql: 'PREFIX nci: <http://ncicb.nci.nih.gov/xml/owl/EVS/Thesaurus.owl#>\n' +
                'PREFIX dc: <http://purl.org/dc/elements/1.1/>\n' +
                'PREFIX xsd: <http://www.w3.org/2001/XMLSchema#>\n' +
                'SELECT DISTINCT (REPLACE(STR(?s), "^.*/aop.stressor/", "") AS ?id) (str(?title) as ?name)\n' +
                'WHERE { ?s a nci:C54571 ; dc:title ?title . }\n' +
                'ORDER BY xsd:integer(?id)',
            valueField: 'id',
            labelField: 'name',
            placeholder: 'Type stressor ID or name...'
        },
        chemical: {
            // value is the CAS registry number (a string with hyphens, e.g. 100-42-5)
            sparql: 'PREFIX cheminf: <http://semanticscience.org/resource/CHEMINF_>\n' +
                'PREFIX dc: <http://purl.org/dc/elements/1.1/>\n' +
                'SELECT DISTINCT (str(?casid) AS ?id) (str(?title) as ?name)\n' +
                'WHERE { ?cas a cheminf:000000 ; dc:title ?title ; cheminf:000446 ?casid . }\n' +
                'ORDER BY ?title',
            valueField: 'id',
            labelField: 'name',
            placeholder: 'Type CAS number or chemical name...'
        },
        taxon: {
            // NCBI taxa carry several synonym titles per id; concatenate them all
            // so the field is searchable by latin name, common name, or taxon id.
            sparql: 'PREFIX ncbitaxon: <http://purl.bioontology.org/ontology/NCBITAXON/>\n' +
                'PREFIX dc: <http://purl.org/dc/elements/1.1/>\n' +
                'PREFIX xsd: <http://www.w3.org/2001/XMLSchema#>\n' +
                'SELECT (REPLACE(STR(?taxon), "^.*/NCBITAXON/", "") AS ?id) (GROUP_CONCAT(DISTINCT str(?title); separator=" / ") AS ?name)\n' +
                'WHERE { ?taxon a ncbitaxon:131567 ; dc:title ?title . }\n' +
                'GROUP BY ?taxon\n' +
                'ORDER BY xsd:integer(REPLACE(STR(?taxon), "^.*/NCBITAXON/", ""))',
            valueField: 'id',
            labelField: 'name',
            placeholder: 'Type NCBI taxon ID, latin or common name...'
        }
    },
    welcomeTitle: "AOP-Wiki RDF Explorer",
    welcomeMessage: "<p>Browse and run SPARQL queries against the AOP-Wiki RDF endpoint.</p><ul><li><strong>Browse examples</strong> in the tree on the right — queries are organised by Adverse Outcome Pathways, Key Events, Key Event Relationships, Stressors, and federated queries</li><li><strong>Edit parameters</strong> to customise queries for your AOP, KE, or stressor of interest</li><li><strong>Write your own SPARQL</strong> directly in the editor below — namespace prefixes for the AOP ontology and identifier services are pre-loaded</li><li><strong>Name AOP Ontology terms</strong> by their label, e.g. <code>AOPO:adverse_outcome_pathway</code> for <code>AOPO:0000062</code>; typing <code>AOPO:</code> lists the names</li></ul>",

    // ---- Phase 9: Query Reliability knobs ----
    // queryTimeoutMs: XHR timeout in milliseconds. Hung requests fail in bounded
    // time instead of polling indefinitely. Forks for federated/heavy queries
    // may bump this to 120000 or higher. (RELIAB-05)
    queryTimeoutMs: 60000,

    // maxGetUrlBytes: Single threshold gating BOTH the GET→POST method switch
    // and the permalink refusal. Computed against the prefixed, URL-encoded
    // query length. 4000 is conservative (well below nginx 8KB default and
    // Cloudflare 8KB limit). (RELIAB-03 + RELIAB-04)
    maxGetUrlBytes: 4000,

    // sendPrefixBlock: Controls PREFIX block delivery to the endpoint.
    //   'auto'  — used-only token-scan; prepend only prefixes the query
    //             references and that are NOT already declared inline (default).
    //   true    — force-prepend ALL CONFIG.namespaces entries not already
    //             declared inline (predictable, slightly heavier URL).
    //   false   — skip prepending entirely (rely on server-registered prefixes;
    //             best for Virtuoso-only forks). (RELIAB-01)
    sendPrefixBlock: 'auto',

    // Bitly token for short permalinks (empty = show the full link).
    bitlyToken: "b0021fe4839aefbc4e7967b3578443d9ea6e89bf"
};

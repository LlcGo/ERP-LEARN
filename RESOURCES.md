# MES / ERP Resources

> 面向学习者：课文与 `reference/` 已是中文消化稿。下列外文链接供教师/代理核对出处，**不作为学员必读作业**。

## Knowledge

- [ISA-95 Standard overview (ISA)](https://www.isa.org/standards-and-publications/isa-standards/isa-95-standard)
  Official framing of enterprise–control integration and the Level 0–4 hierarchy (ERP at L4, MOM/MES at L3). Use for: system layering, ERP↔MES boundary language.
- [NIST Response to MES RFI (1999)](https://tsapps.nist.gov/publication/get_pdf.cfm?pub_id=821014)
  Primary-source MES definition adapted from MESA, plus functional views. Use for: what “MES” means functionally (not as a vendor package).
- [ISA assumes MESA educational content (2026-06-30)](https://www.isa.org/news-press-releases/2026/june/isa-announces-assumption-of-mesa-content)
  MESA International ceased operations; ISA stewards its educational programs/content. Use for: where to look for MESA-era materials going forward.
- [ASCM / APICS ERP definition (via CPIM excerpt)](https://learningsystem.ascm.org/wp-content/uploads/2019/11/CPIM_LS_2020_Excerpt-2.pdf)
  Dictionary-style ERP definition and how ERP relates to manufacturing planning & control (MPC). Use for: “ERP is process + shared data, not just software.”
- [ASCM Supply Chain Dictionary (18th ed. landing)](https://www.ascm.org/)
  Canonical glossary for supply-chain / MPC terms used with ERP. Use for: precise wording of MRP, MPS, S&OP, etc.
- [APICS Introduction to ERP (Missouri Enterprise summary)](https://www.missourienterprise.org/know-how/supply-chain/apics-introduction-to-erp/)
  Short reminder that ERP is the process system; software is the tool inside it. Use for: pitching “process first” to product stakeholders.
- [Manufacturing Planning and Control for Supply Chain Management (Jacobs / Vollmann et al. — ERP chapter view)](https://ndl.ethernet.edu.et/server/api/core/bitstreams/a92670a0-dced-4396-814f-db5fbaea7717/content)
  Academic MPC text: ERP as shared database + integrated modules supporting planning/execution. Use for: IT vs management views of ERP; why consistent definitions matter.

## Wisdom (Communities)

- [ISA (International Society of Automation)](https://www.isa.org/)
  Standards body behind ISA-95/88; now also home for former MESA education. Use for: definitions, networking, formal training.
- [r/PLC](https://www.reddit.com/r/PLC)
  Practitioners discussing OT/IT, MES roles, and ISA-95 in the wild. Use for: reality checks on architecture choices (noise varies).
- [r/SCADA](https://www.reddit.com/r/SCADA)
  Shop-floor systems and MES-adjacent stack talk. Use for: SCADA↔MES integration anecdotes.

- [APICS CPIM 2025 Module 4 — Supply (MRP inputs table)](https://learnhrm.hclspdev.com/assets/ascm-common/files/cpim1/pdf/APICS_CPIM_2025_Mod4.pdf)
  MPS / BOM / planning factors / inventory status as MRP inputs; MRP objectives and outputs. Use for: lesson on MRP data contracts and GIGO.
- [ASCM CSCP Mod2 — ERP as modular suite + common data source](https://learnhrm.hclspdev.com/assets/ascm-common/files/cscp1/pdf/CSCP_2025_Mod2.pdf)
  Short bullets: modularized suite, automated interactions, common data source. Use for: ERP module-map framing without vendor lock-in.
- [APICS Dictionary inventory terms (independent / dependent demand)](https://studylib.net/doc/8099943/apics-dictionary-inventory-terms)
  Dictionary wording for independent vs dependent demand. Use for: demand-type lesson definitions.
- [Closed-loop MRP / MRP II Dictionary excerpts](https://www.supplychainbusinesssolutions.com.au/manufacturing-resources-planning)
  Full APICS-style definitions of closed-loop MRP (planning + execution feedback) and MRP II. Use for: closed-loop lesson.
- [Dennis Brandl — Business to Manufacturing Collaboration (ISA-95 categories)](http://www.cpdee.ufmg.br/~luizt/seixas/Especializacao/Download/DownloadFiles/Brandl%20-%20Business%20to%20Manufacturing%20Collaboration.pdf)
  Schedule / performance / capability style categories for L3↔L4 exchange. Use for: MES–ERP handoff lesson.

## Gaps

- Full ANSI/ISA-95 / IEC 62264 text is paywalled — lessons cite the public ISA overview + NIST, not the paid PDF.
- MESA White Paper 6 (MESA-11 original) is harder to obtain post-shutdown; NIST appendix quotes the functions — prefer NIST when citing the 11 functions.
- Need a high-trust, non-vendor Chinese primary explainer for workshop use (search later if needed).

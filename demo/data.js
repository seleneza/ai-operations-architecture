window.DEMO = {
  "normal": {
    "title": "A request becomes a tracked item",
    "intro": "A new date is proposed. Evidence is validated and a review authorises its import.",
    "trace": [
      {
        "title": "Collect and preserve versions",
        "state": "local",
        "detail": "Simulated read-only sources. Every observation retains its origin and coverage.",
        "data": {
          "message": {
            "id": "msg-demo-01",
            "version": "version-demo-01",
            "text": "For Studio A, could you move the session to 18 January?"
          },
          "calendar": {
            "date": "2027-01-16",
            "coverage": "partial",
            "source": "Fictional calendar"
          },
          "staff": {
            "text": "A team is waiting for confirmation.",
            "role": "internal_context_only"
          },
          "task_system": {
            "coverage": "partial",
            "fresh_read": true
          }
        }
      },
      {
        "title": "Prepare a bounded packet",
        "state": "local",
        "detail": "The actual engine limits each client packet to 5 changed messages, 5 subjects and 10 context messages, with an 80,000-character ceiling.",
        "data": {
          "id": "packet-demo-01",
          "data": {
            "client": "client-demo-a",
            "changed_ids": [
              "msg-demo-01"
            ],
            "messages": [
              {
                "id": "msg-demo-01",
                "version": "version-demo-01",
                "text": "For Studio A, could you move the session to 18 January?"
              }
            ],
            "context": [],
            "subjects": [
              {
                "id": "subject-demo-01"
              }
            ]
          }
        }
      },
      {
        "title": "Authorise the exact content",
        "state": "review",
        "detail": "In the actual system, authorisation binds the packet, prompt and schema, expires and permits one invocation. This illustrative stage makes no network request.",
        "data": {
          "packet_digest": "33c94b7e4f2d4a91c34e7c3441aac6136e963586ebe641a5e8e9a8687d8b0c93",
          "scope": "fictional-demo-only",
          "provider_call": false
        }
      },
      {
        "title": "Inspect a structured response",
        "state": "fixture",
        "detail": "A prewritten demonstration response, not model-generated. Actual AI performs semantic interpretation at this stage.",
        "data": {
          "packet_id": "packet-demo-01",
          "client": "client-demo-a",
          "reviews": [
            {
              "message_id": "msg-demo-01",
              "classification": "existing_subject",
              "subject_id": "subject-demo-01",
              "new_subject_title": null,
              "facts": [
                {
                  "text": "A new date is requested.",
                  "evidence_id": "msg-demo-01",
                  "quote": "For Studio A, could you move the session to 18 January?",
                  "version": "version-demo-01"
                }
              ],
              "situation": "Date-change request requiring crosschecks.",
              "proposed_next_step": "Compare with application observations, then request a decision.",
              "limits": [
                "The request does not prove that the calendar was changed."
              ]
            }
          ]
        }
      },
      {
        "title": "Validate the references",
        "state": "validated",
        "detail": "The extracted validator actually runs: message coverage, fields, identifiers, versions and exact quotes. Semantic correctness still requires review.",
        "data": {
          "references_valid": true,
          "coverage_valid": true,
          "conclusions_status": "manual_semantic_review_required",
          "response_hash": "41da0a34289424ec964e5bf684fce8553773b161b25a7d457a3687472c0201f5"
        }
      },
      {
        "title": "Review before import",
        "state": "review",
        "detail": "A valid format is insufficient: attribution and conclusions need review. This stage is simulated in the demo.",
        "data": {
          "semantic_review": "simulated",
          "attribution": "reviewed",
          "human_followup": "Open"
        }
      },
      {
        "title": "Import with a receipt",
        "state": "local",
        "detail": "The actual engine persists the result, receipt and checkpoint in one transaction. This demo uses a small in-memory registry.",
        "data": {
          "receipt": "receipt-demo-01",
          "records": 1,
          "human_state": "Open",
          "reopening_proposal": false
        }
      },
      {
        "title": "Crosscheck and report",
        "state": "partial",
        "detail": "A request does not prove execution. Observed and requested dates remain distinct. Partial coverage stays visible.",
        "data": {
          "requested_date": "2027-01-18",
          "observed_date": "2027-01-16",
          "control": "Needs review — partial coverage",
          "external_writes": 0,
          "human_state": "Open",
          "content_stock": "Illustration only — no stock calculation in this scenario",
          "work_delivery": "not_demonstrated"
        }
      }
    ],
    "result": "Single import; follow-up needs review",
    "imports": 1,
    "model_calls": 0,
    "simulated_responses": 1
  },
  "unchanged": {
    "title": "No changes",
    "intro": "These versions have already been processed. The registry remains readable without another analysis.",
    "trace": [
      {
        "title": "Collect and preserve versions",
        "state": "local",
        "detail": "Simulated read-only sources. Every observation retains its origin and coverage.",
        "data": {
          "message": {
            "id": "msg-demo-01",
            "version": "version-demo-01",
            "text": "For Studio A, could you move the session to 18 January?"
          },
          "calendar": {
            "date": "2027-01-16",
            "coverage": "partial",
            "source": "Fictional calendar"
          },
          "staff": {
            "text": "A team is waiting for confirmation.",
            "role": "internal_context_only"
          },
          "task_system": {
            "coverage": "partial",
            "fresh_read": true
          }
        }
      },
      {
        "title": "Compare against processed versions",
        "state": "skipped",
        "detail": "No new version: no packet to analyse. Local reads remain available.",
        "data": {
          "changed_ids": [],
          "model_calls": 0,
          "new_imports": 0
        }
      }
    ],
    "result": "No analysis needed",
    "imports": 0,
    "model_calls": 0,
    "simulated_responses": 0
  },
  "citation": {
    "title": "Invented quotation",
    "intro": "The fictional response quotes text absent from the message. The original validator rejects it.",
    "trace": [
      {
        "title": "Collect and preserve versions",
        "state": "local",
        "detail": "Simulated read-only sources. Every observation retains its origin and coverage.",
        "data": {
          "message": {
            "id": "msg-demo-01",
            "version": "version-demo-01",
            "text": "For Studio A, could you move the session to 18 January?"
          },
          "calendar": {
            "date": "2027-01-16",
            "coverage": "partial",
            "source": "Fictional calendar"
          },
          "staff": {
            "text": "A team is waiting for confirmation.",
            "role": "internal_context_only"
          },
          "task_system": {
            "coverage": "partial",
            "fresh_read": true
          }
        }
      },
      {
        "title": "Prepare a bounded packet",
        "state": "local",
        "detail": "The actual engine limits each client packet to 5 changed messages, 5 subjects and 10 context messages, with an 80,000-character ceiling.",
        "data": {
          "id": "packet-demo-01",
          "data": {
            "client": "client-demo-a",
            "changed_ids": [
              "msg-demo-01"
            ],
            "messages": [
              {
                "id": "msg-demo-01",
                "version": "version-demo-01",
                "text": "For Studio A, could you move the session to 18 January?"
              }
            ],
            "context": [],
            "subjects": [
              {
                "id": "subject-demo-01"
              }
            ]
          }
        }
      },
      {
        "title": "Authorise the exact content",
        "state": "review",
        "detail": "In the actual system, authorisation binds the packet, prompt and schema, expires and permits one invocation. This illustrative stage makes no network request.",
        "data": {
          "packet_digest": "33c94b7e4f2d4a91c34e7c3441aac6136e963586ebe641a5e8e9a8687d8b0c93",
          "scope": "fictional-demo-only",
          "provider_call": false
        }
      },
      {
        "title": "Inspect a structured response",
        "state": "fixture",
        "detail": "A prewritten demonstration response, not model-generated. Actual AI performs semantic interpretation at this stage.",
        "data": {
          "packet_id": "packet-demo-01",
          "client": "client-demo-a",
          "reviews": [
            {
              "message_id": "msg-demo-01",
              "classification": "existing_subject",
              "subject_id": "subject-demo-01",
              "new_subject_title": null,
              "facts": [
                {
                  "text": "A new date is requested.",
                  "evidence_id": "msg-demo-01",
                  "quote": "The session is definitely confirmed.",
                  "version": "version-demo-01"
                }
              ],
              "situation": "Date-change request requiring crosschecks.",
              "proposed_next_step": "Compare with application observations, then request a decision.",
              "limits": [
                "The request does not prove that the calendar was changed."
              ]
            }
          ]
        }
      },
      {
        "title": "Block the response",
        "state": "blocked",
        "detail": "The quote does not match the source. No import or checkpoint advancement.",
        "data": {
          "error": "Citation absent/ambiguous or wrong version",
          "new_imports": 0
        }
      }
    ],
    "result": "Quotation rejected",
    "imports": 0,
    "model_calls": 0,
    "simulated_responses": 1
  },
  "ambiguous": {
    "title": "Ambiguous attribution",
    "intro": "A request without proven attribution stays pending, even when its response format is valid.",
    "trace": [
      {
        "title": "Collect and preserve versions",
        "state": "local",
        "detail": "Simulated read-only sources. Every observation retains its origin and coverage.",
        "data": {
          "message": {
            "id": "msg-demo-01",
            "version": "version-demo-01",
            "text": "For Studio A, could you move the session to 18 January?"
          },
          "calendar": {
            "date": "2027-01-16",
            "coverage": "partial",
            "source": "Fictional calendar"
          },
          "staff": {
            "text": "A team is waiting for confirmation.",
            "role": "internal_context_only"
          },
          "task_system": {
            "coverage": "partial",
            "fresh_read": true
          }
        }
      },
      {
        "title": "Prepare a bounded packet",
        "state": "local",
        "detail": "The actual engine limits each client packet to 5 changed messages, 5 subjects and 10 context messages, with an 80,000-character ceiling.",
        "data": {
          "id": "packet-demo-01",
          "data": {
            "client": "client-demo-a",
            "changed_ids": [
              "msg-demo-01"
            ],
            "messages": [
              {
                "id": "msg-demo-01",
                "version": "version-demo-01",
                "text": "For Studio A, could you move the session to 18 January?"
              }
            ],
            "context": [],
            "subjects": [
              {
                "id": "subject-demo-01"
              }
            ]
          }
        }
      },
      {
        "title": "Authorise the exact content",
        "state": "review",
        "detail": "In the actual system, authorisation binds the packet, prompt and schema, expires and permits one invocation. This illustrative stage makes no network request.",
        "data": {
          "packet_digest": "33c94b7e4f2d4a91c34e7c3441aac6136e963586ebe641a5e8e9a8687d8b0c93",
          "scope": "fictional-demo-only",
          "provider_call": false
        }
      },
      {
        "title": "Inspect a structured response",
        "state": "fixture",
        "detail": "A prewritten demonstration response, not model-generated. Actual AI performs semantic interpretation at this stage.",
        "data": {
          "packet_id": "packet-demo-01",
          "client": "client-demo-a",
          "reviews": [
            {
              "message_id": "msg-demo-01",
              "classification": "client_attribution_uncertain",
              "subject_id": null,
              "new_subject_title": null,
              "facts": [
                {
                  "text": "A new date is requested.",
                  "evidence_id": "msg-demo-01",
                  "quote": "For Studio A, could you move the session to 18 January?",
                  "version": "version-demo-01"
                }
              ],
              "situation": null,
              "proposed_next_step": "Request confirmation of attribution.",
              "limits": [
                "The request does not prove that the calendar was changed."
              ]
            }
          ]
        }
      },
      {
        "title": "Validate the references",
        "state": "validated",
        "detail": "The extracted validator actually runs: message coverage, fields, identifiers, versions and exact quotes. Semantic correctness still requires review.",
        "data": {
          "references_valid": true,
          "coverage_valid": true,
          "conclusions_status": "manual_semantic_review_required",
          "response_hash": "8015f9419f20e62126ac46b3f5a5e5f203219e6c3e317ebbf4f6f413136d7157"
        }
      },
      {
        "title": "Review before import",
        "state": "review",
        "detail": "A valid format is insufficient: attribution and conclusions need review. This stage is simulated in the demo.",
        "data": {
          "semantic_review": "simulated",
          "attribution": "unresolved",
          "human_followup": "Open"
        }
      },
      {
        "title": "Keep pending",
        "state": "blocked",
        "detail": "A check blocks the import. The reduced model illustrates the actual engine rule.",
        "data": {
          "reason": "Unresolved attribution remains pending",
          "new_imports": 0
        }
      }
    ],
    "result": "Attribution needs review",
    "imports": 0,
    "model_calls": 0,
    "simulated_responses": 1
  },
  "stale": {
    "title": "The source has changed",
    "intro": "A new version arrives after preparation. The old result cannot be imported.",
    "trace": [
      {
        "title": "Collect and preserve versions",
        "state": "local",
        "detail": "Simulated read-only sources. Every observation retains its origin and coverage.",
        "data": {
          "message": {
            "id": "msg-demo-01",
            "version": "version-demo-01",
            "text": "For Studio A, could you move the session to 18 January?"
          },
          "calendar": {
            "date": "2027-01-16",
            "coverage": "partial",
            "source": "Fictional calendar"
          },
          "staff": {
            "text": "A team is waiting for confirmation.",
            "role": "internal_context_only"
          },
          "task_system": {
            "coverage": "partial",
            "fresh_read": true
          }
        }
      },
      {
        "title": "Prepare a bounded packet",
        "state": "local",
        "detail": "The actual engine limits each client packet to 5 changed messages, 5 subjects and 10 context messages, with an 80,000-character ceiling.",
        "data": {
          "id": "packet-demo-01",
          "data": {
            "client": "client-demo-a",
            "changed_ids": [
              "msg-demo-01"
            ],
            "messages": [
              {
                "id": "msg-demo-01",
                "version": "version-demo-01",
                "text": "For Studio A, could you move the session to 18 January?"
              }
            ],
            "context": [],
            "subjects": [
              {
                "id": "subject-demo-01"
              }
            ]
          }
        }
      },
      {
        "title": "Authorise the exact content",
        "state": "review",
        "detail": "In the actual system, authorisation binds the packet, prompt and schema, expires and permits one invocation. This illustrative stage makes no network request.",
        "data": {
          "packet_digest": "33c94b7e4f2d4a91c34e7c3441aac6136e963586ebe641a5e8e9a8687d8b0c93",
          "scope": "fictional-demo-only",
          "provider_call": false
        }
      },
      {
        "title": "Inspect a structured response",
        "state": "fixture",
        "detail": "A prewritten demonstration response, not model-generated. Actual AI performs semantic interpretation at this stage.",
        "data": {
          "packet_id": "packet-demo-01",
          "client": "client-demo-a",
          "reviews": [
            {
              "message_id": "msg-demo-01",
              "classification": "existing_subject",
              "subject_id": "subject-demo-01",
              "new_subject_title": null,
              "facts": [
                {
                  "text": "A new date is requested.",
                  "evidence_id": "msg-demo-01",
                  "quote": "For Studio A, could you move the session to 18 January?",
                  "version": "version-demo-01"
                }
              ],
              "situation": "Date-change request requiring crosschecks.",
              "proposed_next_step": "Compare with application observations, then request a decision.",
              "limits": [
                "The request does not prove that the calendar was changed."
              ]
            }
          ]
        }
      },
      {
        "title": "Validate the references",
        "state": "validated",
        "detail": "The extracted validator actually runs: message coverage, fields, identifiers, versions and exact quotes. Semantic correctness still requires review.",
        "data": {
          "references_valid": true,
          "coverage_valid": true,
          "conclusions_status": "manual_semantic_review_required",
          "response_hash": "41da0a34289424ec964e5bf684fce8553773b161b25a7d457a3687472c0201f5"
        }
      },
      {
        "title": "Review before import",
        "state": "review",
        "detail": "A valid format is insufficient: attribution and conclusions need review. This stage is simulated in the demo.",
        "data": {
          "semantic_review": "simulated",
          "attribution": "reviewed",
          "human_followup": "Open"
        }
      },
      {
        "title": "Keep pending",
        "state": "blocked",
        "detail": "A check blocks the import. The reduced model illustrates the actual engine rule.",
        "data": {
          "reason": "Source version changed",
          "new_imports": 0
        }
      }
    ],
    "result": "Source changed: new review required",
    "imports": 0,
    "model_calls": 0,
    "simulated_responses": 1
  },
  "closed": {
    "title": "Human decision preserved",
    "intro": "New evidence concerns a closed subject. It proposes reopening without overriding the closure.",
    "trace": [
      {
        "title": "Collect and preserve versions",
        "state": "local",
        "detail": "Simulated read-only sources. Every observation retains its origin and coverage.",
        "data": {
          "message": {
            "id": "msg-demo-01",
            "version": "version-demo-01",
            "text": "For Studio A, could you move the session to 18 January?"
          },
          "calendar": {
            "date": "2027-01-16",
            "coverage": "partial",
            "source": "Fictional calendar"
          },
          "staff": {
            "text": "A team is waiting for confirmation.",
            "role": "internal_context_only"
          },
          "task_system": {
            "coverage": "partial",
            "fresh_read": true
          }
        }
      },
      {
        "title": "Prepare a bounded packet",
        "state": "local",
        "detail": "The actual engine limits each client packet to 5 changed messages, 5 subjects and 10 context messages, with an 80,000-character ceiling.",
        "data": {
          "id": "packet-demo-01",
          "data": {
            "client": "client-demo-a",
            "changed_ids": [
              "msg-demo-01"
            ],
            "messages": [
              {
                "id": "msg-demo-01",
                "version": "version-demo-01",
                "text": "For Studio A, could you move the session to 18 January?"
              }
            ],
            "context": [],
            "subjects": [
              {
                "id": "subject-demo-01"
              }
            ]
          }
        }
      },
      {
        "title": "Authorise the exact content",
        "state": "review",
        "detail": "In the actual system, authorisation binds the packet, prompt and schema, expires and permits one invocation. This illustrative stage makes no network request.",
        "data": {
          "packet_digest": "33c94b7e4f2d4a91c34e7c3441aac6136e963586ebe641a5e8e9a8687d8b0c93",
          "scope": "fictional-demo-only",
          "provider_call": false
        }
      },
      {
        "title": "Inspect a structured response",
        "state": "fixture",
        "detail": "A prewritten demonstration response, not model-generated. Actual AI performs semantic interpretation at this stage.",
        "data": {
          "packet_id": "packet-demo-01",
          "client": "client-demo-a",
          "reviews": [
            {
              "message_id": "msg-demo-01",
              "classification": "existing_subject",
              "subject_id": "subject-demo-01",
              "new_subject_title": null,
              "facts": [
                {
                  "text": "A new date is requested.",
                  "evidence_id": "msg-demo-01",
                  "quote": "For Studio A, could you move the session to 18 January?",
                  "version": "version-demo-01"
                }
              ],
              "situation": "Date-change request requiring crosschecks.",
              "proposed_next_step": "Compare with application observations, then request a decision.",
              "limits": [
                "The request does not prove that the calendar was changed."
              ]
            }
          ]
        }
      },
      {
        "title": "Validate the references",
        "state": "validated",
        "detail": "The extracted validator actually runs: message coverage, fields, identifiers, versions and exact quotes. Semantic correctness still requires review.",
        "data": {
          "references_valid": true,
          "coverage_valid": true,
          "conclusions_status": "manual_semantic_review_required",
          "response_hash": "41da0a34289424ec964e5bf684fce8553773b161b25a7d457a3687472c0201f5"
        }
      },
      {
        "title": "Review before import",
        "state": "review",
        "detail": "A valid format is insufficient: attribution and conclusions need review. This stage is simulated in the demo.",
        "data": {
          "semantic_review": "simulated",
          "attribution": "reviewed",
          "human_followup": "Closed"
        }
      },
      {
        "title": "Import with a receipt",
        "state": "local",
        "detail": "The actual engine persists the result, receipt and checkpoint in one transaction. This demo uses a small in-memory registry.",
        "data": {
          "receipt": "receipt-demo-01",
          "records": 1,
          "human_state": "Closed",
          "reopening_proposal": true
        }
      },
      {
        "title": "Crosscheck and report",
        "state": "partial",
        "detail": "A request does not prove execution. Observed and requested dates remain distinct. Partial coverage stays visible.",
        "data": {
          "requested_date": "2027-01-18",
          "observed_date": "2027-01-16",
          "control": "Needs review — partial coverage",
          "external_writes": 0,
          "human_state": "Closed",
          "content_stock": "Illustration only — no stock calculation in this scenario",
          "work_delivery": "not_demonstrated"
        }
      }
    ],
    "result": "Reopening proposed; closure preserved",
    "imports": 1,
    "model_calls": 0,
    "simulated_responses": 1
  },
  "replay": {
    "title": "Replay without duplication",
    "intro": "A response lost in the interface does not justify a second analysis or import.",
    "trace": [
      {
        "title": "Collect and preserve versions",
        "state": "local",
        "detail": "Simulated read-only sources. Every observation retains its origin and coverage.",
        "data": {
          "message": {
            "id": "msg-demo-01",
            "version": "version-demo-01",
            "text": "For Studio A, could you move the session to 18 January?"
          },
          "calendar": {
            "date": "2027-01-16",
            "coverage": "partial",
            "source": "Fictional calendar"
          },
          "staff": {
            "text": "A team is waiting for confirmation.",
            "role": "internal_context_only"
          },
          "task_system": {
            "coverage": "partial",
            "fresh_read": true
          }
        }
      },
      {
        "title": "Prepare a bounded packet",
        "state": "local",
        "detail": "The actual engine limits each client packet to 5 changed messages, 5 subjects and 10 context messages, with an 80,000-character ceiling.",
        "data": {
          "id": "packet-demo-01",
          "data": {
            "client": "client-demo-a",
            "changed_ids": [
              "msg-demo-01"
            ],
            "messages": [
              {
                "id": "msg-demo-01",
                "version": "version-demo-01",
                "text": "For Studio A, could you move the session to 18 January?"
              }
            ],
            "context": [],
            "subjects": [
              {
                "id": "subject-demo-01"
              }
            ]
          }
        }
      },
      {
        "title": "Authorise the exact content",
        "state": "review",
        "detail": "In the actual system, authorisation binds the packet, prompt and schema, expires and permits one invocation. This illustrative stage makes no network request.",
        "data": {
          "packet_digest": "33c94b7e4f2d4a91c34e7c3441aac6136e963586ebe641a5e8e9a8687d8b0c93",
          "scope": "fictional-demo-only",
          "provider_call": false
        }
      },
      {
        "title": "Inspect a structured response",
        "state": "fixture",
        "detail": "A prewritten demonstration response, not model-generated. Actual AI performs semantic interpretation at this stage.",
        "data": {
          "packet_id": "packet-demo-01",
          "client": "client-demo-a",
          "reviews": [
            {
              "message_id": "msg-demo-01",
              "classification": "existing_subject",
              "subject_id": "subject-demo-01",
              "new_subject_title": null,
              "facts": [
                {
                  "text": "A new date is requested.",
                  "evidence_id": "msg-demo-01",
                  "quote": "For Studio A, could you move the session to 18 January?",
                  "version": "version-demo-01"
                }
              ],
              "situation": "Date-change request requiring crosschecks.",
              "proposed_next_step": "Compare with application observations, then request a decision.",
              "limits": [
                "The request does not prove that the calendar was changed."
              ]
            }
          ]
        }
      },
      {
        "title": "Validate the references",
        "state": "validated",
        "detail": "The extracted validator actually runs: message coverage, fields, identifiers, versions and exact quotes. Semantic correctness still requires review.",
        "data": {
          "references_valid": true,
          "coverage_valid": true,
          "conclusions_status": "manual_semantic_review_required",
          "response_hash": "41da0a34289424ec964e5bf684fce8553773b161b25a7d457a3687472c0201f5"
        }
      },
      {
        "title": "Review before import",
        "state": "review",
        "detail": "A valid format is insufficient: attribution and conclusions need review. This stage is simulated in the demo.",
        "data": {
          "semantic_review": "simulated",
          "attribution": "reviewed",
          "human_followup": "Open"
        }
      },
      {
        "title": "Import with a receipt",
        "state": "local",
        "detail": "The actual engine persists the result, receipt and checkpoint in one transaction. This demo uses a small in-memory registry.",
        "data": {
          "receipt": "receipt-demo-01",
          "records": 1,
          "human_state": "Open",
          "reopening_proposal": false
        }
      },
      {
        "title": "Replay the same import",
        "state": "local",
        "detail": "The existing receipt is returned. No new record and no additional analysis.",
        "data": {
          "status": "replayed",
          "records": 1
        }
      },
      {
        "title": "Crosscheck and report",
        "state": "partial",
        "detail": "A request does not prove execution. Observed and requested dates remain distinct. Partial coverage stays visible.",
        "data": {
          "requested_date": "2027-01-18",
          "observed_date": "2027-01-16",
          "control": "Needs review — partial coverage",
          "external_writes": 0,
          "human_state": "Open",
          "content_stock": "Illustration only — no stock calculation in this scenario",
          "work_delivery": "not_demonstrated"
        }
      }
    ],
    "result": "Single import; follow-up needs review",
    "imports": 1,
    "model_calls": 0,
    "simulated_responses": 1
  },
  "quota": {
    "title": "Partial collection",
    "intro": "One source is unavailable. Reporting stays partial and retains the date of the last known state.",
    "trace": [
      {
        "title": "Collect and preserve versions",
        "state": "local",
        "detail": "Simulated read-only sources. Every observation retains its origin and coverage.",
        "data": {
          "message": {
            "id": "msg-demo-01",
            "version": "version-demo-01",
            "text": "For Studio A, could you move the session to 18 January?"
          },
          "calendar": {
            "date": "2027-01-16",
            "coverage": "partial",
            "source": "Fictional calendar"
          },
          "staff": {
            "text": "A team is waiting for confirmation.",
            "role": "internal_context_only"
          },
          "task_system": {
            "coverage": "blocked",
            "fresh_read": false
          }
        }
      },
      {
        "title": "Prepare a bounded packet",
        "state": "local",
        "detail": "The actual engine limits each client packet to 5 changed messages, 5 subjects and 10 context messages, with an 80,000-character ceiling.",
        "data": {
          "id": "packet-demo-01",
          "data": {
            "client": "client-demo-a",
            "changed_ids": [
              "msg-demo-01"
            ],
            "messages": [
              {
                "id": "msg-demo-01",
                "version": "version-demo-01",
                "text": "For Studio A, could you move the session to 18 January?"
              }
            ],
            "context": [],
            "subjects": [
              {
                "id": "subject-demo-01"
              }
            ]
          }
        }
      },
      {
        "title": "Authorise the exact content",
        "state": "review",
        "detail": "In the actual system, authorisation binds the packet, prompt and schema, expires and permits one invocation. This illustrative stage makes no network request.",
        "data": {
          "packet_digest": "33c94b7e4f2d4a91c34e7c3441aac6136e963586ebe641a5e8e9a8687d8b0c93",
          "scope": "fictional-demo-only",
          "provider_call": false
        }
      },
      {
        "title": "Inspect a structured response",
        "state": "fixture",
        "detail": "A prewritten demonstration response, not model-generated. Actual AI performs semantic interpretation at this stage.",
        "data": {
          "packet_id": "packet-demo-01",
          "client": "client-demo-a",
          "reviews": [
            {
              "message_id": "msg-demo-01",
              "classification": "existing_subject",
              "subject_id": "subject-demo-01",
              "new_subject_title": null,
              "facts": [
                {
                  "text": "A new date is requested.",
                  "evidence_id": "msg-demo-01",
                  "quote": "For Studio A, could you move the session to 18 January?",
                  "version": "version-demo-01"
                }
              ],
              "situation": "Date-change request requiring crosschecks.",
              "proposed_next_step": "Compare with application observations, then request a decision.",
              "limits": [
                "The request does not prove that the calendar was changed."
              ]
            }
          ]
        }
      },
      {
        "title": "Validate the references",
        "state": "validated",
        "detail": "The extracted validator actually runs: message coverage, fields, identifiers, versions and exact quotes. Semantic correctness still requires review.",
        "data": {
          "references_valid": true,
          "coverage_valid": true,
          "conclusions_status": "manual_semantic_review_required",
          "response_hash": "41da0a34289424ec964e5bf684fce8553773b161b25a7d457a3687472c0201f5"
        }
      },
      {
        "title": "Review before import",
        "state": "review",
        "detail": "A valid format is insufficient: attribution and conclusions need review. This stage is simulated in the demo.",
        "data": {
          "semantic_review": "simulated",
          "attribution": "reviewed",
          "human_followup": "Open"
        }
      },
      {
        "title": "Import with a receipt",
        "state": "local",
        "detail": "The actual engine persists the result, receipt and checkpoint in one transaction. This demo uses a small in-memory registry.",
        "data": {
          "receipt": "receipt-demo-01",
          "records": 1,
          "human_state": "Open",
          "reopening_proposal": false
        }
      },
      {
        "title": "Crosscheck and report",
        "state": "partial",
        "detail": "A request does not prove execution. Observed and requested dates remain distinct. Partial coverage stays visible.",
        "data": {
          "requested_date": "2027-01-18",
          "observed_date": "2027-01-16",
          "control": "Needs review — partial coverage",
          "external_writes": 0,
          "human_state": "Open",
          "content_stock": "Last receipt retained; source blocked",
          "work_delivery": "not_demonstrated"
        }
      }
    ],
    "result": "Partial report with visible limits",
    "imports": 1,
    "model_calls": 0,
    "simulated_responses": 1
  }
};

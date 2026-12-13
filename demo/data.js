window.DEMO = {
  "normal": {
    "title": "Une demande devient un suivi",
    "intro": "Une nouvelle date est proposée. Les preuves sont validées, puis une revue autorise son import.",
    "trace": [
      {
        "title": "Collecter et conserver les versions",
        "state": "local",
        "detail": "Sources simulées en lecture seule. Chaque observation garde son origine et sa couverture.",
        "data": {
          "message": {
            "id": "msg-demo-01",
            "version": "version-demo-01",
            "text": "Pour le dossier Atelier A, pouvez-vous déplacer la séance au 18 janvier ?"
          },
          "calendar": {
            "date": "2027-01-16",
            "coverage": "partial",
            "source": "Calendar fictif"
          },
          "staff": {
            "text": "Une équipe attend une confirmation.",
            "role": "internal_context_only"
          },
          "task_system": {
            "coverage": "partial",
            "fresh_read": true
          }
        }
      },
      {
        "title": "Préparer un paquet borné",
        "state": "local",
        "detail": "Le moteur réel limite chaque paquet client à 5 messages modifiés, 5 sujets et 10 messages de contexte, avec un plafond de 80 000 caractères.",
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
                "text": "Pour le dossier Atelier A, pouvez-vous déplacer la séance au 18 janvier ?"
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
        "title": "Autoriser le contenu exact",
        "state": "review",
        "detail": "Dans le système réel, l’autorisation lie paquet, prompt et schéma, expire et ne vaut que pour une invocation. Ici : étape illustrative, aucun accès réseau.",
        "data": {
          "packet_digest": "d039cc8b108deb548d1b399b7ff38b4341e6e739dcb8110d1d3ccb8f19a101af",
          "scope": "fictional-demo-only",
          "provider_call": false
        }
      },
      {
        "title": "Examiner une réponse structurée",
        "state": "fixture",
        "detail": "Réponse écrite pour cette démonstration, pas générée par un modèle. L’IA réelle intervient ici pour l’interprétation sémantique.",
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
                  "text": "Une nouvelle date est demandée.",
                  "evidence_id": "msg-demo-01",
                  "quote": "Pour le dossier Atelier A, pouvez-vous déplacer la séance au 18 janvier ?",
                  "version": "version-demo-01"
                }
              ],
              "situation": "Demande de changement de date, à recouper.",
              "proposed_next_step": "Comparer avec les observations applicatives puis faire arbitrer.",
              "limits": [
                "La demande ne prouve pas que le calendrier a été modifié."
              ]
            }
          ]
        }
      },
      {
        "title": "Vérifier les références",
        "state": "validated",
        "detail": "Exécution réelle du validateur extrait : couverture des messages, champs, identifiants, version et citation exacte. La justesse sémantique nécessite encore une revue.",
        "data": {
          "references_valid": true,
          "coverage_valid": true,
          "conclusions_status": "manual_semantic_review_required",
          "response_hash": "27d3431ce344e62925cdd65d248be25f285019fade22e7814893f298c2abf4b5"
        }
      },
      {
        "title": "Revoir avant import",
        "state": "review",
        "detail": "Le format valide ne suffit pas : le rattachement et les conclusions sont revus. Cette étape est simulée dans la démo.",
        "data": {
          "semantic_review": "simulated",
          "attribution": "reviewed",
          "human_followup": "Ouvert"
        }
      },
      {
        "title": "Importer avec un reçu",
        "state": "local",
        "detail": "Le moteur réel persiste résultat, reçu et reprise dans une transaction. Cette démo utilise un petit registre en mémoire.",
        "data": {
          "receipt": "receipt-demo-01",
          "records": 1,
          "human_state": "Ouvert",
          "reopening_proposal": false
        }
      },
      {
        "title": "Recouper et restituer",
        "state": "partial",
        "detail": "Une demande ne prouve pas son exécution. La date observée reste distincte de la date demandée. La couverture partielle reste visible.",
        "data": {
          "requested_date": "2027-01-18",
          "observed_date": "2027-01-16",
          "control": "À vérifier — couverture partielle",
          "external_writes": 0,
          "human_state": "Ouvert",
          "content_stock": "Illustration seulement — pas de calcul de stock dans ce scénario",
          "work_delivery": "not_demonstrated"
        }
      }
    ],
    "result": "Import unique et suivi à vérifier",
    "imports": 1,
    "model_calls": 0,
    "simulated_responses": 1
  },
  "unchanged": {
    "title": "Aucun changement",
    "intro": "Les versions sont déjà traitées. Le registre reste consultable sans nouvelle analyse.",
    "trace": [
      {
        "title": "Collecter et conserver les versions",
        "state": "local",
        "detail": "Sources simulées en lecture seule. Chaque observation garde son origine et sa couverture.",
        "data": {
          "message": {
            "id": "msg-demo-01",
            "version": "version-demo-01",
            "text": "Pour le dossier Atelier A, pouvez-vous déplacer la séance au 18 janvier ?"
          },
          "calendar": {
            "date": "2027-01-16",
            "coverage": "partial",
            "source": "Calendar fictif"
          },
          "staff": {
            "text": "Une équipe attend une confirmation.",
            "role": "internal_context_only"
          },
          "task_system": {
            "coverage": "partial",
            "fresh_read": true
          }
        }
      },
      {
        "title": "Comparer aux versions traitées",
        "state": "skipped",
        "detail": "Aucune version nouvelle : aucun paquet à analyser. Une lecture locale reste possible.",
        "data": {
          "changed_ids": [],
          "model_calls": 0,
          "new_imports": 0
        }
      }
    ],
    "result": "Aucune analyse nécessaire",
    "imports": 0,
    "model_calls": 0,
    "simulated_responses": 0
  },
  "citation": {
    "title": "Citation inventée",
    "intro": "La réponse fictive cite une phrase absente du message. Le validateur original la refuse.",
    "trace": [
      {
        "title": "Collecter et conserver les versions",
        "state": "local",
        "detail": "Sources simulées en lecture seule. Chaque observation garde son origine et sa couverture.",
        "data": {
          "message": {
            "id": "msg-demo-01",
            "version": "version-demo-01",
            "text": "Pour le dossier Atelier A, pouvez-vous déplacer la séance au 18 janvier ?"
          },
          "calendar": {
            "date": "2027-01-16",
            "coverage": "partial",
            "source": "Calendar fictif"
          },
          "staff": {
            "text": "Une équipe attend une confirmation.",
            "role": "internal_context_only"
          },
          "task_system": {
            "coverage": "partial",
            "fresh_read": true
          }
        }
      },
      {
        "title": "Préparer un paquet borné",
        "state": "local",
        "detail": "Le moteur réel limite chaque paquet client à 5 messages modifiés, 5 sujets et 10 messages de contexte, avec un plafond de 80 000 caractères.",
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
                "text": "Pour le dossier Atelier A, pouvez-vous déplacer la séance au 18 janvier ?"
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
        "title": "Autoriser le contenu exact",
        "state": "review",
        "detail": "Dans le système réel, l’autorisation lie paquet, prompt et schéma, expire et ne vaut que pour une invocation. Ici : étape illustrative, aucun accès réseau.",
        "data": {
          "packet_digest": "d039cc8b108deb548d1b399b7ff38b4341e6e739dcb8110d1d3ccb8f19a101af",
          "scope": "fictional-demo-only",
          "provider_call": false
        }
      },
      {
        "title": "Examiner une réponse structurée",
        "state": "fixture",
        "detail": "Réponse écrite pour cette démonstration, pas générée par un modèle. L’IA réelle intervient ici pour l’interprétation sémantique.",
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
                  "text": "Une nouvelle date est demandée.",
                  "evidence_id": "msg-demo-01",
                  "quote": "La séance est définitivement confirmée.",
                  "version": "version-demo-01"
                }
              ],
              "situation": "Demande de changement de date, à recouper.",
              "proposed_next_step": "Comparer avec les observations applicatives puis faire arbitrer.",
              "limits": [
                "La demande ne prouve pas que le calendrier a été modifié."
              ]
            }
          ]
        }
      },
      {
        "title": "Bloquer la réponse",
        "state": "blocked",
        "detail": "La citation ne correspond pas à la source. Aucun import ni point de reprise avancé.",
        "data": {
          "error": "Citation absent/ambiguous or wrong version",
          "new_imports": 0
        }
      }
    ],
    "result": "Citation refusée",
    "imports": 0,
    "model_calls": 0,
    "simulated_responses": 1
  },
  "ambiguous": {
    "title": "Attribution ambiguë",
    "intro": "Une demande sans rattachement démontré reste en attente, même si le format de réponse est correct.",
    "trace": [
      {
        "title": "Collecter et conserver les versions",
        "state": "local",
        "detail": "Sources simulées en lecture seule. Chaque observation garde son origine et sa couverture.",
        "data": {
          "message": {
            "id": "msg-demo-01",
            "version": "version-demo-01",
            "text": "Pour le dossier Atelier A, pouvez-vous déplacer la séance au 18 janvier ?"
          },
          "calendar": {
            "date": "2027-01-16",
            "coverage": "partial",
            "source": "Calendar fictif"
          },
          "staff": {
            "text": "Une équipe attend une confirmation.",
            "role": "internal_context_only"
          },
          "task_system": {
            "coverage": "partial",
            "fresh_read": true
          }
        }
      },
      {
        "title": "Préparer un paquet borné",
        "state": "local",
        "detail": "Le moteur réel limite chaque paquet client à 5 messages modifiés, 5 sujets et 10 messages de contexte, avec un plafond de 80 000 caractères.",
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
                "text": "Pour le dossier Atelier A, pouvez-vous déplacer la séance au 18 janvier ?"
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
        "title": "Autoriser le contenu exact",
        "state": "review",
        "detail": "Dans le système réel, l’autorisation lie paquet, prompt et schéma, expire et ne vaut que pour une invocation. Ici : étape illustrative, aucun accès réseau.",
        "data": {
          "packet_digest": "d039cc8b108deb548d1b399b7ff38b4341e6e739dcb8110d1d3ccb8f19a101af",
          "scope": "fictional-demo-only",
          "provider_call": false
        }
      },
      {
        "title": "Examiner une réponse structurée",
        "state": "fixture",
        "detail": "Réponse écrite pour cette démonstration, pas générée par un modèle. L’IA réelle intervient ici pour l’interprétation sémantique.",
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
                  "text": "Une nouvelle date est demandée.",
                  "evidence_id": "msg-demo-01",
                  "quote": "Pour le dossier Atelier A, pouvez-vous déplacer la séance au 18 janvier ?",
                  "version": "version-demo-01"
                }
              ],
              "situation": null,
              "proposed_next_step": "Faire confirmer le rattachement.",
              "limits": [
                "La demande ne prouve pas que le calendrier a été modifié."
              ]
            }
          ]
        }
      },
      {
        "title": "Vérifier les références",
        "state": "validated",
        "detail": "Exécution réelle du validateur extrait : couverture des messages, champs, identifiants, version et citation exacte. La justesse sémantique nécessite encore une revue.",
        "data": {
          "references_valid": true,
          "coverage_valid": true,
          "conclusions_status": "manual_semantic_review_required",
          "response_hash": "daaaa17683732b518e34064e3d6b87a6bd02c6cc1dc113d46250395545c83959"
        }
      },
      {
        "title": "Revoir avant import",
        "state": "review",
        "detail": "Le format valide ne suffit pas : le rattachement et les conclusions sont revus. Cette étape est simulée dans la démo.",
        "data": {
          "semantic_review": "simulated",
          "attribution": "unresolved",
          "human_followup": "Ouvert"
        }
      },
      {
        "title": "Conserver en attente",
        "state": "blocked",
        "detail": "Un contrôle empêche l’import. Le modèle réduit illustre la règle du moteur réel.",
        "data": {
          "reason": "Unresolved attribution remains pending",
          "new_imports": 0
        }
      }
    ],
    "result": "Attribution à vérifier",
    "imports": 0,
    "model_calls": 0,
    "simulated_responses": 1
  },
  "stale": {
    "title": "La source a changé",
    "intro": "Une nouvelle version arrive après préparation. Le résultat ancien ne peut pas être importé.",
    "trace": [
      {
        "title": "Collecter et conserver les versions",
        "state": "local",
        "detail": "Sources simulées en lecture seule. Chaque observation garde son origine et sa couverture.",
        "data": {
          "message": {
            "id": "msg-demo-01",
            "version": "version-demo-01",
            "text": "Pour le dossier Atelier A, pouvez-vous déplacer la séance au 18 janvier ?"
          },
          "calendar": {
            "date": "2027-01-16",
            "coverage": "partial",
            "source": "Calendar fictif"
          },
          "staff": {
            "text": "Une équipe attend une confirmation.",
            "role": "internal_context_only"
          },
          "task_system": {
            "coverage": "partial",
            "fresh_read": true
          }
        }
      },
      {
        "title": "Préparer un paquet borné",
        "state": "local",
        "detail": "Le moteur réel limite chaque paquet client à 5 messages modifiés, 5 sujets et 10 messages de contexte, avec un plafond de 80 000 caractères.",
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
                "text": "Pour le dossier Atelier A, pouvez-vous déplacer la séance au 18 janvier ?"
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
        "title": "Autoriser le contenu exact",
        "state": "review",
        "detail": "Dans le système réel, l’autorisation lie paquet, prompt et schéma, expire et ne vaut que pour une invocation. Ici : étape illustrative, aucun accès réseau.",
        "data": {
          "packet_digest": "d039cc8b108deb548d1b399b7ff38b4341e6e739dcb8110d1d3ccb8f19a101af",
          "scope": "fictional-demo-only",
          "provider_call": false
        }
      },
      {
        "title": "Examiner une réponse structurée",
        "state": "fixture",
        "detail": "Réponse écrite pour cette démonstration, pas générée par un modèle. L’IA réelle intervient ici pour l’interprétation sémantique.",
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
                  "text": "Une nouvelle date est demandée.",
                  "evidence_id": "msg-demo-01",
                  "quote": "Pour le dossier Atelier A, pouvez-vous déplacer la séance au 18 janvier ?",
                  "version": "version-demo-01"
                }
              ],
              "situation": "Demande de changement de date, à recouper.",
              "proposed_next_step": "Comparer avec les observations applicatives puis faire arbitrer.",
              "limits": [
                "La demande ne prouve pas que le calendrier a été modifié."
              ]
            }
          ]
        }
      },
      {
        "title": "Vérifier les références",
        "state": "validated",
        "detail": "Exécution réelle du validateur extrait : couverture des messages, champs, identifiants, version et citation exacte. La justesse sémantique nécessite encore une revue.",
        "data": {
          "references_valid": true,
          "coverage_valid": true,
          "conclusions_status": "manual_semantic_review_required",
          "response_hash": "27d3431ce344e62925cdd65d248be25f285019fade22e7814893f298c2abf4b5"
        }
      },
      {
        "title": "Revoir avant import",
        "state": "review",
        "detail": "Le format valide ne suffit pas : le rattachement et les conclusions sont revus. Cette étape est simulée dans la démo.",
        "data": {
          "semantic_review": "simulated",
          "attribution": "reviewed",
          "human_followup": "Ouvert"
        }
      },
      {
        "title": "Conserver en attente",
        "state": "blocked",
        "detail": "Un contrôle empêche l’import. Le modèle réduit illustre la règle du moteur réel.",
        "data": {
          "reason": "Source version changed",
          "new_imports": 0
        }
      }
    ],
    "result": "Source modifiée : nouvelle revue requise",
    "imports": 0,
    "model_calls": 0,
    "simulated_responses": 1
  },
  "closed": {
    "title": "Décision humaine préservée",
    "intro": "Une nouvelle preuve concerne un sujet terminé. Elle propose une réouverture sans annuler la clôture.",
    "trace": [
      {
        "title": "Collecter et conserver les versions",
        "state": "local",
        "detail": "Sources simulées en lecture seule. Chaque observation garde son origine et sa couverture.",
        "data": {
          "message": {
            "id": "msg-demo-01",
            "version": "version-demo-01",
            "text": "Pour le dossier Atelier A, pouvez-vous déplacer la séance au 18 janvier ?"
          },
          "calendar": {
            "date": "2027-01-16",
            "coverage": "partial",
            "source": "Calendar fictif"
          },
          "staff": {
            "text": "Une équipe attend une confirmation.",
            "role": "internal_context_only"
          },
          "task_system": {
            "coverage": "partial",
            "fresh_read": true
          }
        }
      },
      {
        "title": "Préparer un paquet borné",
        "state": "local",
        "detail": "Le moteur réel limite chaque paquet client à 5 messages modifiés, 5 sujets et 10 messages de contexte, avec un plafond de 80 000 caractères.",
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
                "text": "Pour le dossier Atelier A, pouvez-vous déplacer la séance au 18 janvier ?"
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
        "title": "Autoriser le contenu exact",
        "state": "review",
        "detail": "Dans le système réel, l’autorisation lie paquet, prompt et schéma, expire et ne vaut que pour une invocation. Ici : étape illustrative, aucun accès réseau.",
        "data": {
          "packet_digest": "d039cc8b108deb548d1b399b7ff38b4341e6e739dcb8110d1d3ccb8f19a101af",
          "scope": "fictional-demo-only",
          "provider_call": false
        }
      },
      {
        "title": "Examiner une réponse structurée",
        "state": "fixture",
        "detail": "Réponse écrite pour cette démonstration, pas générée par un modèle. L’IA réelle intervient ici pour l’interprétation sémantique.",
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
                  "text": "Une nouvelle date est demandée.",
                  "evidence_id": "msg-demo-01",
                  "quote": "Pour le dossier Atelier A, pouvez-vous déplacer la séance au 18 janvier ?",
                  "version": "version-demo-01"
                }
              ],
              "situation": "Demande de changement de date, à recouper.",
              "proposed_next_step": "Comparer avec les observations applicatives puis faire arbitrer.",
              "limits": [
                "La demande ne prouve pas que le calendrier a été modifié."
              ]
            }
          ]
        }
      },
      {
        "title": "Vérifier les références",
        "state": "validated",
        "detail": "Exécution réelle du validateur extrait : couverture des messages, champs, identifiants, version et citation exacte. La justesse sémantique nécessite encore une revue.",
        "data": {
          "references_valid": true,
          "coverage_valid": true,
          "conclusions_status": "manual_semantic_review_required",
          "response_hash": "27d3431ce344e62925cdd65d248be25f285019fade22e7814893f298c2abf4b5"
        }
      },
      {
        "title": "Revoir avant import",
        "state": "review",
        "detail": "Le format valide ne suffit pas : le rattachement et les conclusions sont revus. Cette étape est simulée dans la démo.",
        "data": {
          "semantic_review": "simulated",
          "attribution": "reviewed",
          "human_followup": "Terminé"
        }
      },
      {
        "title": "Importer avec un reçu",
        "state": "local",
        "detail": "Le moteur réel persiste résultat, reçu et reprise dans une transaction. Cette démo utilise un petit registre en mémoire.",
        "data": {
          "receipt": "receipt-demo-01",
          "records": 1,
          "human_state": "Terminé",
          "reopening_proposal": true
        }
      },
      {
        "title": "Recouper et restituer",
        "state": "partial",
        "detail": "Une demande ne prouve pas son exécution. La date observée reste distincte de la date demandée. La couverture partielle reste visible.",
        "data": {
          "requested_date": "2027-01-18",
          "observed_date": "2027-01-16",
          "control": "À vérifier — couverture partielle",
          "external_writes": 0,
          "human_state": "Terminé",
          "content_stock": "Illustration seulement — pas de calcul de stock dans ce scénario",
          "work_delivery": "not_demonstrated"
        }
      }
    ],
    "result": "Réouverture proposée, clôture conservée",
    "imports": 1,
    "model_calls": 0,
    "simulated_responses": 1
  },
  "replay": {
    "title": "Rejouer sans dupliquer",
    "intro": "Une réponse perdue côté interface ne justifie pas une deuxième analyse ni un deuxième import.",
    "trace": [
      {
        "title": "Collecter et conserver les versions",
        "state": "local",
        "detail": "Sources simulées en lecture seule. Chaque observation garde son origine et sa couverture.",
        "data": {
          "message": {
            "id": "msg-demo-01",
            "version": "version-demo-01",
            "text": "Pour le dossier Atelier A, pouvez-vous déplacer la séance au 18 janvier ?"
          },
          "calendar": {
            "date": "2027-01-16",
            "coverage": "partial",
            "source": "Calendar fictif"
          },
          "staff": {
            "text": "Une équipe attend une confirmation.",
            "role": "internal_context_only"
          },
          "task_system": {
            "coverage": "partial",
            "fresh_read": true
          }
        }
      },
      {
        "title": "Préparer un paquet borné",
        "state": "local",
        "detail": "Le moteur réel limite chaque paquet client à 5 messages modifiés, 5 sujets et 10 messages de contexte, avec un plafond de 80 000 caractères.",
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
                "text": "Pour le dossier Atelier A, pouvez-vous déplacer la séance au 18 janvier ?"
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
        "title": "Autoriser le contenu exact",
        "state": "review",
        "detail": "Dans le système réel, l’autorisation lie paquet, prompt et schéma, expire et ne vaut que pour une invocation. Ici : étape illustrative, aucun accès réseau.",
        "data": {
          "packet_digest": "d039cc8b108deb548d1b399b7ff38b4341e6e739dcb8110d1d3ccb8f19a101af",
          "scope": "fictional-demo-only",
          "provider_call": false
        }
      },
      {
        "title": "Examiner une réponse structurée",
        "state": "fixture",
        "detail": "Réponse écrite pour cette démonstration, pas générée par un modèle. L’IA réelle intervient ici pour l’interprétation sémantique.",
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
                  "text": "Une nouvelle date est demandée.",
                  "evidence_id": "msg-demo-01",
                  "quote": "Pour le dossier Atelier A, pouvez-vous déplacer la séance au 18 janvier ?",
                  "version": "version-demo-01"
                }
              ],
              "situation": "Demande de changement de date, à recouper.",
              "proposed_next_step": "Comparer avec les observations applicatives puis faire arbitrer.",
              "limits": [
                "La demande ne prouve pas que le calendrier a été modifié."
              ]
            }
          ]
        }
      },
      {
        "title": "Vérifier les références",
        "state": "validated",
        "detail": "Exécution réelle du validateur extrait : couverture des messages, champs, identifiants, version et citation exacte. La justesse sémantique nécessite encore une revue.",
        "data": {
          "references_valid": true,
          "coverage_valid": true,
          "conclusions_status": "manual_semantic_review_required",
          "response_hash": "27d3431ce344e62925cdd65d248be25f285019fade22e7814893f298c2abf4b5"
        }
      },
      {
        "title": "Revoir avant import",
        "state": "review",
        "detail": "Le format valide ne suffit pas : le rattachement et les conclusions sont revus. Cette étape est simulée dans la démo.",
        "data": {
          "semantic_review": "simulated",
          "attribution": "reviewed",
          "human_followup": "Ouvert"
        }
      },
      {
        "title": "Importer avec un reçu",
        "state": "local",
        "detail": "Le moteur réel persiste résultat, reçu et reprise dans une transaction. Cette démo utilise un petit registre en mémoire.",
        "data": {
          "receipt": "receipt-demo-01",
          "records": 1,
          "human_state": "Ouvert",
          "reopening_proposal": false
        }
      },
      {
        "title": "Rejouer le même import",
        "state": "local",
        "detail": "Le reçu existant est renvoyé. Aucun nouvel enregistrement et aucune nouvelle analyse.",
        "data": {
          "status": "replayed",
          "records": 1
        }
      },
      {
        "title": "Recouper et restituer",
        "state": "partial",
        "detail": "Une demande ne prouve pas son exécution. La date observée reste distincte de la date demandée. La couverture partielle reste visible.",
        "data": {
          "requested_date": "2027-01-18",
          "observed_date": "2027-01-16",
          "control": "À vérifier — couverture partielle",
          "external_writes": 0,
          "human_state": "Ouvert",
          "content_stock": "Illustration seulement — pas de calcul de stock dans ce scénario",
          "work_delivery": "not_demonstrated"
        }
      }
    ],
    "result": "Import unique et suivi à vérifier",
    "imports": 1,
    "model_calls": 0,
    "simulated_responses": 1
  },
  "quota": {
    "title": "Collecte partielle",
    "intro": "Une source ne répond pas. Le bilan reste partiel et conserve la date du dernier état connu.",
    "trace": [
      {
        "title": "Collecter et conserver les versions",
        "state": "local",
        "detail": "Sources simulées en lecture seule. Chaque observation garde son origine et sa couverture.",
        "data": {
          "message": {
            "id": "msg-demo-01",
            "version": "version-demo-01",
            "text": "Pour le dossier Atelier A, pouvez-vous déplacer la séance au 18 janvier ?"
          },
          "calendar": {
            "date": "2027-01-16",
            "coverage": "partial",
            "source": "Calendar fictif"
          },
          "staff": {
            "text": "Une équipe attend une confirmation.",
            "role": "internal_context_only"
          },
          "task_system": {
            "coverage": "blocked",
            "fresh_read": false
          }
        }
      },
      {
        "title": "Préparer un paquet borné",
        "state": "local",
        "detail": "Le moteur réel limite chaque paquet client à 5 messages modifiés, 5 sujets et 10 messages de contexte, avec un plafond de 80 000 caractères.",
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
                "text": "Pour le dossier Atelier A, pouvez-vous déplacer la séance au 18 janvier ?"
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
        "title": "Autoriser le contenu exact",
        "state": "review",
        "detail": "Dans le système réel, l’autorisation lie paquet, prompt et schéma, expire et ne vaut que pour une invocation. Ici : étape illustrative, aucun accès réseau.",
        "data": {
          "packet_digest": "d039cc8b108deb548d1b399b7ff38b4341e6e739dcb8110d1d3ccb8f19a101af",
          "scope": "fictional-demo-only",
          "provider_call": false
        }
      },
      {
        "title": "Examiner une réponse structurée",
        "state": "fixture",
        "detail": "Réponse écrite pour cette démonstration, pas générée par un modèle. L’IA réelle intervient ici pour l’interprétation sémantique.",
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
                  "text": "Une nouvelle date est demandée.",
                  "evidence_id": "msg-demo-01",
                  "quote": "Pour le dossier Atelier A, pouvez-vous déplacer la séance au 18 janvier ?",
                  "version": "version-demo-01"
                }
              ],
              "situation": "Demande de changement de date, à recouper.",
              "proposed_next_step": "Comparer avec les observations applicatives puis faire arbitrer.",
              "limits": [
                "La demande ne prouve pas que le calendrier a été modifié."
              ]
            }
          ]
        }
      },
      {
        "title": "Vérifier les références",
        "state": "validated",
        "detail": "Exécution réelle du validateur extrait : couverture des messages, champs, identifiants, version et citation exacte. La justesse sémantique nécessite encore une revue.",
        "data": {
          "references_valid": true,
          "coverage_valid": true,
          "conclusions_status": "manual_semantic_review_required",
          "response_hash": "27d3431ce344e62925cdd65d248be25f285019fade22e7814893f298c2abf4b5"
        }
      },
      {
        "title": "Revoir avant import",
        "state": "review",
        "detail": "Le format valide ne suffit pas : le rattachement et les conclusions sont revus. Cette étape est simulée dans la démo.",
        "data": {
          "semantic_review": "simulated",
          "attribution": "reviewed",
          "human_followup": "Ouvert"
        }
      },
      {
        "title": "Importer avec un reçu",
        "state": "local",
        "detail": "Le moteur réel persiste résultat, reçu et reprise dans une transaction. Cette démo utilise un petit registre en mémoire.",
        "data": {
          "receipt": "receipt-demo-01",
          "records": 1,
          "human_state": "Ouvert",
          "reopening_proposal": false
        }
      },
      {
        "title": "Recouper et restituer",
        "state": "partial",
        "detail": "Une demande ne prouve pas son exécution. La date observée reste distincte de la date demandée. La couverture partielle reste visible.",
        "data": {
          "requested_date": "2027-01-18",
          "observed_date": "2027-01-16",
          "control": "À vérifier — couverture partielle",
          "external_writes": 0,
          "human_state": "Ouvert",
          "content_stock": "Dernier reçu conservé, source bloquée",
          "work_delivery": "not_demonstrated"
        }
      }
    ],
    "result": "Bilan partiel, limites visibles",
    "imports": 1,
    "model_calls": 0,
    "simulated_responses": 1
  }
};

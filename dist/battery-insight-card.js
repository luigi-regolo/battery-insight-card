/*
 * Battery Insight Card 2.0
 * Copyright (c) 2026 luigi-regolo
 * SPDX-License-Identifier: GPL-3.0-only
 */
(() => {
  'use strict';
  const VERSION = '2.0';
  const TAG = 'battery-insight-card';
  const EDITOR = 'battery-insight-card-editor';
  const LIMIT = 50;

  // Predefined sections: id, icon. Names come from the translations.
  const PRESETS = [
    ['smartphone', 'mdi:devices'],
    ['volumetrici', 'mdi:motion-sensor'],
    ['porte-finestre', 'mdi:door'],
    ['altri-sensori', 'mdi:access-point'],
    ['spioncino', 'mdi:doorbell-video'],
    ['lock', 'mdi:lock-outline'],
    ['allarme', 'mdi:shield-home-outline'],
    ['termosifoni', 'mdi:radiator'],
  ];
  // Italian names saved by 1.x configurations: treated as "not customised", so they follow the UI language.
  const LEGACY_NAMES = {
    smartphone: 'Dispositivi personali', volumetrici: 'Volumetrici', 'porte-finestre': 'Porte e finestre',
    'altri-sensori': 'Altri sensori', spioncino: 'Spioncino', lock: 'Lock', allarme: 'Allarme', termosifoni: 'Termosifoni',
  };
  const LEGACY_TITLES = ['Stato batterie'];

  // ---------------------------------------------------------------- translations
  const I18N = {
    it: {
      title: 'Batterie casa', next: 'Prossima a scaricarsi', no_data: 'Nessun dato', weakest: 'Più scarica',
      regular_one: 'regolare', regular_other: 'regolari', low_one: 'bassa', low_other: 'basse',
      critical_one: 'critica', critical_other: 'critiche', na: 'N/D', ok: 'OK',
      f_regular: 'Regolari', f_low: 'Basse', f_critical: 'Critiche', f_na: 'Non disponibili',
      all: 'Tutte le batterie', device_one: 'dispositivo', device_other: 'dispositivi', none: 'Nessun dispositivo',
      s_critical: 'Batteria critica', s_low: 'Batteria scarica', s_ok: 'Batteria regolare', s_na: 'Stato non disponibile',
      show_all: 'Mostra tutte le batterie', hide_list: 'Chiudi elenco', empty: 'Aggiungi i sensori batteria dall’editor della card.',
      show_filter: 'Mostra le batterie: {name}',
      tab_general: 'Generale', tab_sections: 'Sezioni', tab_thresholds: 'Soglie',
      e_title: 'Titolo', e_excluded: 'Sezioni escluse dal cerchio',
      e_excluded_help: 'Non finiscono nel cerchio né in «Prossima a scaricarsi». Restano nei pallini e negli elenchi.',
      e_show_next: 'Mostra «Prossima a scaricarsi»', e_hide_empty: 'Nascondi sezioni senza dispositivi',
      e_show_na: 'Mostra batterie non disponibili',
      e_sections_help: 'Ogni sezione è un’icona nella barra in basso della card. Aprila per scegliere nome, icona e sensori.',
      e_visible: 'Mostra sezione', e_name: 'Nome', e_icon: 'Icona', e_sensors: 'Sensori batteria', e_add_sensor: 'Aggiungi un sensore batteria',
      e_no_sensors: 'Nessun sensore in questa sezione.', e_up: 'Sposta su', e_down: 'Sposta giù', e_remove: 'Rimuovi',
      e_remove_section: 'Rimuovi sezione', e_add_section: 'Aggiungi sezione', e_new_section: 'Nuova sezione',
      e_find: 'Trova batterie non assegnate', e_unassigned: 'Batterie non assegnate',
      e_unassigned_help: 'Sensori batteria di casa che non sono in nessuna sezione. Scegli dove metterli.',
      e_all_assigned: 'Tutte le batterie sono assegnate.', e_add: 'Aggiungi', e_hidden: 'nascosta',
      e_count_one: '{n} sensore', e_count_other: '{n} sensori',
      e_thr_help: 'L’avviso scatta già al valore impostato. La soglia critica deve essere più bassa di quella di avviso.',
      e_low: 'Avviso batteria', e_critical: 'Batteria critica', e_err_thr: 'La soglia critica deve essere più bassa di quella di avviso.',
      e_err_dup: 'Questo sensore è già in un’altra sezione.', e_err_invalid: 'Seleziona un sensore batteria valido.',
      e_confirm: 'Rimuovere questa sezione? I suoi sensori torneranno tra quelli non assegnati.', e_loading: 'Caricamento dell’editor…',
      p_smartphone: 'Dispositivi personali', p_volumetrici: 'Volumetrici', 'p_porte-finestre': 'Porte e finestre',
      'p_altri-sensori': 'Altri sensori', p_spioncino: 'Spioncino', p_lock: 'Lock', p_allarme: 'Allarme', p_termosifoni: 'Termosifoni',
    },
    en: {
      title: 'Home batteries', next: 'Next to run low', no_data: 'No data', weakest: 'Lowest',
      regular_one: 'healthy', regular_other: 'healthy', low_one: 'low', low_other: 'low',
      critical_one: 'critical', critical_other: 'critical', na: 'N/A', ok: 'OK',
      f_regular: 'Healthy', f_low: 'Low', f_critical: 'Critical', f_na: 'Unavailable',
      all: 'All batteries', device_one: 'device', device_other: 'devices', none: 'No devices',
      s_critical: 'Critical battery', s_low: 'Low battery', s_ok: 'Battery OK', s_na: 'State unavailable',
      show_all: 'Show all batteries', hide_list: 'Close list', empty: 'Add battery sensors from the card editor.',
      show_filter: 'Show batteries: {name}',
      tab_general: 'General', tab_sections: 'Sections', tab_thresholds: 'Thresholds',
      e_title: 'Title', e_excluded: 'Sections excluded from the ring',
      e_excluded_help: 'They are left out of the ring and “Next to run low”. They stay in the dots and in the lists.',
      e_show_next: 'Show “Next to run low”', e_hide_empty: 'Hide sections without devices',
      e_show_na: 'Show unavailable batteries',
      e_sections_help: 'Each section is an icon in the bar at the bottom of the card. Open it to choose name, icon and sensors.',
      e_visible: 'Show section', e_name: 'Name', e_icon: 'Icon', e_sensors: 'Battery sensors', e_add_sensor: 'Add a battery sensor',
      e_no_sensors: 'No sensors in this section.', e_up: 'Move up', e_down: 'Move down', e_remove: 'Remove',
      e_remove_section: 'Remove section', e_add_section: 'Add section', e_new_section: 'New section',
      e_find: 'Find unassigned batteries', e_unassigned: 'Unassigned batteries',
      e_unassigned_help: 'Battery sensors in your home that are not in any section. Choose where to put them.',
      e_all_assigned: 'All batteries are assigned.', e_add: 'Add', e_hidden: 'hidden',
      e_count_one: '{n} sensor', e_count_other: '{n} sensors',
      e_thr_help: 'The warning applies at the set value. The critical threshold must be lower than the warning threshold.',
      e_low: 'Low battery warning', e_critical: 'Critical battery', e_err_thr: 'The critical threshold must be lower than the warning threshold.',
      e_err_dup: 'This sensor is already in another section.', e_err_invalid: 'Select a valid battery sensor.',
      e_confirm: 'Remove this section? Its sensors will go back to the unassigned ones.', e_loading: 'Loading editor…',
      p_smartphone: 'Personal devices', p_volumetrici: 'Motion sensors', 'p_porte-finestre': 'Doors and windows',
      'p_altri-sensori': 'Other sensors', p_spioncino: 'Doorbell camera', p_lock: 'Locks', p_allarme: 'Alarm', p_termosifoni: 'Radiators',
    },
    de: {
      title: 'Batterien zu Hause', next: 'Als Nächstes leer', no_data: 'Keine Daten', weakest: 'Niedrigste',
      regular_one: 'in Ordnung', regular_other: 'in Ordnung', low_one: 'schwach', low_other: 'schwach',
      critical_one: 'kritisch', critical_other: 'kritisch', na: 'k. A.', ok: 'OK',
      f_regular: 'In Ordnung', f_low: 'Schwach', f_critical: 'Kritisch', f_na: 'Nicht verfügbar',
      all: 'Alle Batterien', device_one: 'Gerät', device_other: 'Geräte', none: 'Keine Geräte',
      s_critical: 'Batterie kritisch', s_low: 'Batterie schwach', s_ok: 'Batterie in Ordnung', s_na: 'Status nicht verfügbar',
      show_all: 'Alle Batterien anzeigen', hide_list: 'Liste schließen', empty: 'Füge Batteriesensoren im Karteneditor hinzu.',
      show_filter: 'Batterien anzeigen: {name}',
      tab_general: 'Allgemein', tab_sections: 'Bereiche', tab_thresholds: 'Schwellenwerte',
      e_title: 'Titel', e_excluded: 'Vom Ring ausgeschlossene Bereiche',
      e_excluded_help: 'Sie erscheinen nicht im Ring und nicht unter „Als Nächstes leer“. In den Punkten und Listen bleiben sie sichtbar.',
      e_show_next: '„Als Nächstes leer“ anzeigen', e_hide_empty: 'Bereiche ohne Geräte ausblenden',
      e_show_na: 'Nicht verfügbare Batterien anzeigen',
      e_sections_help: 'Jeder Bereich ist ein Symbol in der unteren Leiste der Karte. Öffne ihn, um Name, Symbol und Sensoren zu wählen.',
      e_visible: 'Bereich anzeigen', e_name: 'Name', e_icon: 'Symbol', e_sensors: 'Batteriesensoren', e_add_sensor: 'Batteriesensor hinzufügen',
      e_no_sensors: 'Keine Sensoren in diesem Bereich.', e_up: 'Nach oben', e_down: 'Nach unten', e_remove: 'Entfernen',
      e_remove_section: 'Bereich entfernen', e_add_section: 'Bereich hinzufügen', e_new_section: 'Neuer Bereich',
      e_find: 'Nicht zugeordnete Batterien finden', e_unassigned: 'Nicht zugeordnete Batterien',
      e_unassigned_help: 'Batteriesensoren in deinem Zuhause, die keinem Bereich zugeordnet sind. Wähle, wohin sie gehören.',
      e_all_assigned: 'Alle Batterien sind zugeordnet.', e_add: 'Hinzufügen', e_hidden: 'ausgeblendet',
      e_count_one: '{n} Sensor', e_count_other: '{n} Sensoren',
      e_thr_help: 'Die Warnung greift bereits beim eingestellten Wert. Der kritische Wert muss unter dem Warnwert liegen.',
      e_low: 'Warnung bei schwacher Batterie', e_critical: 'Kritische Batterie', e_err_thr: 'Der kritische Wert muss unter dem Warnwert liegen.',
      e_err_dup: 'Dieser Sensor ist bereits in einem anderen Bereich.', e_err_invalid: 'Wähle einen gültigen Batteriesensor.',
      e_confirm: 'Diesen Bereich entfernen? Seine Sensoren werden wieder zu nicht zugeordneten.', e_loading: 'Editor wird geladen…',
      p_smartphone: 'Persönliche Geräte', p_volumetrici: 'Bewegungsmelder', 'p_porte-finestre': 'Türen und Fenster',
      'p_altri-sensori': 'Weitere Sensoren', p_spioncino: 'Türklingelkamera', p_lock: 'Schlösser', p_allarme: 'Alarmanlage', p_termosifoni: 'Heizkörper',
    },
    es: {
      title: 'Baterías de casa', next: 'La próxima en agotarse', no_data: 'Sin datos', weakest: 'Más baja',
      regular_one: 'correcta', regular_other: 'correctas', low_one: 'baja', low_other: 'bajas',
      critical_one: 'crítica', critical_other: 'críticas', na: 'N/D', ok: 'OK',
      f_regular: 'Correctas', f_low: 'Bajas', f_critical: 'Críticas', f_na: 'No disponibles',
      all: 'Todas las baterías', device_one: 'dispositivo', device_other: 'dispositivos', none: 'Ningún dispositivo',
      s_critical: 'Batería crítica', s_low: 'Batería baja', s_ok: 'Batería correcta', s_na: 'Estado no disponible',
      show_all: 'Mostrar todas las baterías', hide_list: 'Cerrar lista', empty: 'Añade sensores de batería desde el editor de la tarjeta.',
      show_filter: 'Mostrar baterías: {name}',
      tab_general: 'General', tab_sections: 'Secciones', tab_thresholds: 'Umbrales',
      e_title: 'Título', e_excluded: 'Secciones excluidas del anillo',
      e_excluded_help: 'No aparecen en el anillo ni en «La próxima en agotarse». Siguen en los puntos y en las listas.',
      e_show_next: 'Mostrar «La próxima en agotarse»', e_hide_empty: 'Ocultar secciones sin dispositivos',
      e_show_na: 'Mostrar baterías no disponibles',
      e_sections_help: 'Cada sección es un icono en la barra inferior de la tarjeta. Ábrela para elegir nombre, icono y sensores.',
      e_visible: 'Mostrar sección', e_name: 'Nombre', e_icon: 'Icono', e_sensors: 'Sensores de batería', e_add_sensor: 'Añadir un sensor de batería',
      e_no_sensors: 'No hay sensores en esta sección.', e_up: 'Subir', e_down: 'Bajar', e_remove: 'Quitar',
      e_remove_section: 'Quitar sección', e_add_section: 'Añadir sección', e_new_section: 'Nueva sección',
      e_find: 'Buscar baterías sin asignar', e_unassigned: 'Baterías sin asignar',
      e_unassigned_help: 'Sensores de batería de tu casa que no están en ninguna sección. Elige dónde ponerlos.',
      e_all_assigned: 'Todas las baterías están asignadas.', e_add: 'Añadir', e_hidden: 'oculta',
      e_count_one: '{n} sensor', e_count_other: '{n} sensores',
      e_thr_help: 'El aviso se activa ya en el valor indicado. El umbral crítico debe ser menor que el de aviso.',
      e_low: 'Aviso de batería', e_critical: 'Batería crítica', e_err_thr: 'El umbral crítico debe ser menor que el de aviso.',
      e_err_dup: 'Este sensor ya está en otra sección.', e_err_invalid: 'Selecciona un sensor de batería válido.',
      e_confirm: '¿Quitar esta sección? Sus sensores volverán a estar sin asignar.', e_loading: 'Cargando el editor…',
      p_smartphone: 'Dispositivos personales', p_volumetrici: 'Sensores de movimiento', 'p_porte-finestre': 'Puertas y ventanas',
      'p_altri-sensori': 'Otros sensores', p_spioncino: 'Mirilla', p_lock: 'Cerraduras', p_allarme: 'Alarma', p_termosifoni: 'Radiadores',
    },
    fr: {
      title: 'Batteries de la maison', next: 'Prochaine à s’épuiser', no_data: 'Aucune donnée', weakest: 'La plus faible',
      regular_one: 'correcte', regular_other: 'correctes', low_one: 'faible', low_other: 'faibles',
      critical_one: 'critique', critical_other: 'critiques', na: 'N/D', ok: 'OK',
      f_regular: 'Correctes', f_low: 'Faibles', f_critical: 'Critiques', f_na: 'Indisponibles',
      all: 'Toutes les batteries', device_one: 'appareil', device_other: 'appareils', none: 'Aucun appareil',
      s_critical: 'Batterie critique', s_low: 'Batterie faible', s_ok: 'Batterie correcte', s_na: 'État indisponible',
      show_all: 'Afficher toutes les batteries', hide_list: 'Fermer la liste', empty: 'Ajoutez des capteurs de batterie depuis l’éditeur de la carte.',
      show_filter: 'Afficher les batteries : {name}',
      tab_general: 'Général', tab_sections: 'Sections', tab_thresholds: 'Seuils',
      e_title: 'Titre', e_excluded: 'Sections exclues de l’anneau',
      e_excluded_help: 'Elles n’apparaissent ni dans l’anneau ni dans « Prochaine à s’épuiser ». Elles restent dans les points et les listes.',
      e_show_next: 'Afficher « Prochaine à s’épuiser »', e_hide_empty: 'Masquer les sections sans appareils',
      e_show_na: 'Afficher les batteries indisponibles',
      e_sections_help: 'Chaque section est une icône dans la barre en bas de la carte. Ouvrez-la pour choisir le nom, l’icône et les capteurs.',
      e_visible: 'Afficher la section', e_name: 'Nom', e_icon: 'Icône', e_sensors: 'Capteurs de batterie', e_add_sensor: 'Ajouter un capteur de batterie',
      e_no_sensors: 'Aucun capteur dans cette section.', e_up: 'Monter', e_down: 'Descendre', e_remove: 'Retirer',
      e_remove_section: 'Retirer la section', e_add_section: 'Ajouter une section', e_new_section: 'Nouvelle section',
      e_find: 'Trouver les batteries non attribuées', e_unassigned: 'Batteries non attribuées',
      e_unassigned_help: 'Capteurs de batterie de votre maison qui ne sont dans aucune section. Choisissez où les placer.',
      e_all_assigned: 'Toutes les batteries sont attribuées.', e_add: 'Ajouter', e_hidden: 'masquée',
      e_count_one: '{n} capteur', e_count_other: '{n} capteurs',
      e_thr_help: 'L’alerte s’applique dès la valeur définie. Le seuil critique doit être inférieur au seuil d’alerte.',
      e_low: 'Alerte batterie', e_critical: 'Batterie critique', e_err_thr: 'Le seuil critique doit être inférieur au seuil d’alerte.',
      e_err_dup: 'Ce capteur est déjà dans une autre section.', e_err_invalid: 'Sélectionnez un capteur de batterie valide.',
      e_confirm: 'Retirer cette section ? Ses capteurs redeviendront non attribués.', e_loading: 'Chargement de l’éditeur…',
      p_smartphone: 'Appareils personnels', p_volumetrici: 'Détecteurs de mouvement', 'p_porte-finestre': 'Portes et fenêtres',
      'p_altri-sensori': 'Autres capteurs', p_spioncino: 'Judas connecté', p_lock: 'Serrures', p_allarme: 'Alarme', p_termosifoni: 'Radiateurs',
    },
    nl: {
      title: 'Batterijen in huis', next: 'Als volgende leeg', no_data: 'Geen gegevens', weakest: 'Laagste',
      regular_one: 'in orde', regular_other: 'in orde', low_one: 'laag', low_other: 'laag',
      critical_one: 'kritiek', critical_other: 'kritiek', na: 'n.v.t.', ok: 'OK',
      f_regular: 'In orde', f_low: 'Laag', f_critical: 'Kritiek', f_na: 'Niet beschikbaar',
      all: 'Alle batterijen', device_one: 'apparaat', device_other: 'apparaten', none: 'Geen apparaten',
      s_critical: 'Batterij kritiek', s_low: 'Batterij laag', s_ok: 'Batterij in orde', s_na: 'Status niet beschikbaar',
      show_all: 'Alle batterijen tonen', hide_list: 'Lijst sluiten', empty: 'Voeg batterijsensoren toe via de kaarteditor.',
      show_filter: 'Batterijen tonen: {name}',
      tab_general: 'Algemeen', tab_sections: 'Secties', tab_thresholds: 'Drempels',
      e_title: 'Titel', e_excluded: 'Secties uitgesloten van de ring',
      e_excluded_help: 'Ze komen niet in de ring en niet bij “Als volgende leeg”. Ze blijven zichtbaar in de stippen en de lijsten.',
      e_show_next: '“Als volgende leeg” tonen', e_hide_empty: 'Secties zonder apparaten verbergen',
      e_show_na: 'Niet-beschikbare batterijen tonen',
      e_sections_help: 'Elke sectie is een pictogram in de balk onderaan de kaart. Open hem om naam, pictogram en sensoren te kiezen.',
      e_visible: 'Sectie tonen', e_name: 'Naam', e_icon: 'Pictogram', e_sensors: 'Batterijsensoren', e_add_sensor: 'Batterijsensor toevoegen',
      e_no_sensors: 'Geen sensoren in deze sectie.', e_up: 'Omhoog', e_down: 'Omlaag', e_remove: 'Verwijderen',
      e_remove_section: 'Sectie verwijderen', e_add_section: 'Sectie toevoegen', e_new_section: 'Nieuwe sectie',
      e_find: 'Niet-toegewezen batterijen zoeken', e_unassigned: 'Niet-toegewezen batterijen',
      e_unassigned_help: 'Batterijsensoren in je huis die in geen enkele sectie staan. Kies waar ze horen.',
      e_all_assigned: 'Alle batterijen zijn toegewezen.', e_add: 'Toevoegen', e_hidden: 'verborgen',
      e_count_one: '{n} sensor', e_count_other: '{n} sensoren',
      e_thr_help: 'De waarschuwing geldt al bij de ingestelde waarde. De kritieke drempel moet lager zijn dan de waarschuwingsdrempel.',
      e_low: 'Waarschuwing batterij', e_critical: 'Kritieke batterij', e_err_thr: 'De kritieke drempel moet lager zijn dan de waarschuwingsdrempel.',
      e_err_dup: 'Deze sensor staat al in een andere sectie.', e_err_invalid: 'Kies een geldige batterijsensor.',
      e_confirm: 'Deze sectie verwijderen? De sensoren worden weer niet-toegewezen.', e_loading: 'Editor laden…',
      p_smartphone: 'Persoonlijke apparaten', p_volumetrici: 'Bewegingssensoren', 'p_porte-finestre': 'Deuren en ramen',
      'p_altri-sensori': 'Overige sensoren', p_spioncino: 'Deurbelcamera', p_lock: 'Sloten', p_allarme: 'Alarm', p_termosifoni: 'Radiatoren',
    },
    pl: {
      title: 'Baterie w domu', next: 'Następna do wymiany', no_data: 'Brak danych', weakest: 'Najniższa',
      regular_one: 'w normie', regular_few: 'w normie', regular_many: 'w normie', regular_other: 'w normie',
      low_one: 'słaba', low_few: 'słabe', low_many: 'słabych', low_other: 'słabych',
      critical_one: 'krytyczna', critical_few: 'krytyczne', critical_many: 'krytycznych', critical_other: 'krytycznych',
      na: 'b.d.', ok: 'OK',
      f_regular: 'W normie', f_low: 'Słabe', f_critical: 'Krytyczne', f_na: 'Niedostępne',
      all: 'Wszystkie baterie', device_one: 'urządzenie', device_few: 'urządzenia', device_many: 'urządzeń', device_other: 'urządzeń', none: 'Brak urządzeń',
      s_critical: 'Bateria krytyczna', s_low: 'Słaba bateria', s_ok: 'Bateria w normie', s_na: 'Stan niedostępny',
      show_all: 'Pokaż wszystkie baterie', hide_list: 'Zamknij listę', empty: 'Dodaj czujniki baterii w edytorze karty.',
      show_filter: 'Pokaż baterie: {name}',
      tab_general: 'Ogólne', tab_sections: 'Sekcje', tab_thresholds: 'Progi',
      e_title: 'Tytuł', e_excluded: 'Sekcje wykluczone z pierścienia',
      e_excluded_help: 'Nie trafiają do pierścienia ani do „Następna do wymiany”. Pozostają w kropkach i na listach.',
      e_show_next: 'Pokaż „Następna do wymiany”', e_hide_empty: 'Ukryj sekcje bez urządzeń',
      e_show_na: 'Pokaż niedostępne baterie',
      e_sections_help: 'Każda sekcja to ikona na dolnym pasku karty. Otwórz ją, aby wybrać nazwę, ikonę i czujniki.',
      e_visible: 'Pokaż sekcję', e_name: 'Nazwa', e_icon: 'Ikona', e_sensors: 'Czujniki baterii', e_add_sensor: 'Dodaj czujnik baterii',
      e_no_sensors: 'Brak czujników w tej sekcji.', e_up: 'Przesuń w górę', e_down: 'Przesuń w dół', e_remove: 'Usuń',
      e_remove_section: 'Usuń sekcję', e_add_section: 'Dodaj sekcję', e_new_section: 'Nowa sekcja',
      e_find: 'Znajdź nieprzypisane baterie', e_unassigned: 'Nieprzypisane baterie',
      e_unassigned_help: 'Czujniki baterii w domu, które nie należą do żadnej sekcji. Wybierz, gdzie je umieścić.',
      e_all_assigned: 'Wszystkie baterie są przypisane.', e_add: 'Dodaj', e_hidden: 'ukryta',
      e_count_one: '{n} czujnik', e_count_few: '{n} czujniki', e_count_many: '{n} czujników', e_count_other: '{n} czujnika',
      e_thr_help: 'Ostrzeżenie działa już przy ustawionej wartości. Próg krytyczny musi być niższy niż próg ostrzeżenia.',
      e_low: 'Ostrzeżenie o baterii', e_critical: 'Bateria krytyczna', e_err_thr: 'Próg krytyczny musi być niższy niż próg ostrzeżenia.',
      e_err_dup: 'Ten czujnik jest już w innej sekcji.', e_err_invalid: 'Wybierz prawidłowy czujnik baterii.',
      e_confirm: 'Usunąć tę sekcję? Jej czujniki wrócą do nieprzypisanych.', e_loading: 'Ładowanie edytora…',
      p_smartphone: 'Urządzenia osobiste', p_volumetrici: 'Czujniki ruchu', 'p_porte-finestre': 'Drzwi i okna',
      'p_altri-sensori': 'Inne czujniki', p_spioncino: 'Wizjer', p_lock: 'Zamki', p_allarme: 'Alarm', p_termosifoni: 'Grzejniki',
    },
    'pt-BR': {
      title: 'Baterias da casa', next: 'Próxima a acabar', no_data: 'Sem dados', weakest: 'Mais baixa',
      regular_one: 'normal', regular_other: 'normais', low_one: 'baixa', low_other: 'baixas',
      critical_one: 'crítica', critical_other: 'críticas', na: 'N/D', ok: 'OK',
      f_regular: 'Normais', f_low: 'Baixas', f_critical: 'Críticas', f_na: 'Indisponíveis',
      all: 'Todas as baterias', device_one: 'dispositivo', device_other: 'dispositivos', none: 'Nenhum dispositivo',
      s_critical: 'Bateria crítica', s_low: 'Bateria baixa', s_ok: 'Bateria normal', s_na: 'Estado indisponível',
      show_all: 'Mostrar todas as baterias', hide_list: 'Fechar lista', empty: 'Adicione sensores de bateria pelo editor do cartão.',
      show_filter: 'Mostrar baterias: {name}',
      tab_general: 'Geral', tab_sections: 'Seções', tab_thresholds: 'Limites',
      e_title: 'Título', e_excluded: 'Seções excluídas do anel',
      e_excluded_help: 'Não entram no anel nem em “Próxima a acabar”. Continuam nos pontos e nas listas.',
      e_show_next: 'Mostrar “Próxima a acabar”', e_hide_empty: 'Ocultar seções sem dispositivos',
      e_show_na: 'Mostrar baterias indisponíveis',
      e_sections_help: 'Cada seção é um ícone na barra inferior do cartão. Abra-a para escolher nome, ícone e sensores.',
      e_visible: 'Mostrar seção', e_name: 'Nome', e_icon: 'Ícone', e_sensors: 'Sensores de bateria', e_add_sensor: 'Adicionar um sensor de bateria',
      e_no_sensors: 'Nenhum sensor nesta seção.', e_up: 'Mover para cima', e_down: 'Mover para baixo', e_remove: 'Remover',
      e_remove_section: 'Remover seção', e_add_section: 'Adicionar seção', e_new_section: 'Nova seção',
      e_find: 'Encontrar baterias não atribuídas', e_unassigned: 'Baterias não atribuídas',
      e_unassigned_help: 'Sensores de bateria da sua casa que não estão em nenhuma seção. Escolha onde colocá-los.',
      e_all_assigned: 'Todas as baterias estão atribuídas.', e_add: 'Adicionar', e_hidden: 'oculta',
      e_count_one: '{n} sensor', e_count_other: '{n} sensores',
      e_thr_help: 'O aviso vale já no valor definido. O limite crítico deve ser menor que o limite de aviso.',
      e_low: 'Aviso de bateria', e_critical: 'Bateria crítica', e_err_thr: 'O limite crítico deve ser menor que o limite de aviso.',
      e_err_dup: 'Este sensor já está em outra seção.', e_err_invalid: 'Selecione um sensor de bateria válido.',
      e_confirm: 'Remover esta seção? Os sensores voltarão a ficar não atribuídos.', e_loading: 'Carregando o editor…',
      p_smartphone: 'Dispositivos pessoais', p_volumetrici: 'Sensores de movimento', 'p_porte-finestre': 'Portas e janelas',
      'p_altri-sensori': 'Outros sensores', p_spioncino: 'Olho mágico', p_lock: 'Fechaduras', p_allarme: 'Alarme', p_termosifoni: 'Aquecedores',
    },
  };
  const langOf = hass => {
    const raw = String(hass?.locale?.language || hass?.language || 'en');
    if (I18N[raw]) return raw;
    const base = raw.split(/[-_]/)[0].toLowerCase();
    if (base === 'pt') return 'pt-BR';
    return I18N[base] ? base : 'en';
  };
  const translator = hass => {
    const lang = langOf(hass);
    const dict = I18N[lang], en = I18N.en;
    let rules = null;
    try { rules = new Intl.PluralRules(lang); } catch (e) { rules = null; }
    const t = (key, vars) => {
      const s = dict[key] ?? en[key] ?? key;
      return vars ? s.replace(/\{(\w+)\}/g, (_, k) => vars[k] ?? '') : s;
    };
    t.n = (key, n, vars) => {
      const cat = rules ? rules.select(n) : (n === 1 ? 'one' : 'other');
      const s = dict[`${key}_${cat}`] ?? dict[`${key}_other`] ?? en[`${key}_${n === 1 ? 'one' : 'other'}`] ?? key;
      return s.replace(/\{(\w+)\}/g, (_, k) => (k === 'n' ? n : vars?.[k] ?? ''));
    };
    t.lang = lang;
    return t;
  };

  // ---------------------------------------------------------------- helpers
  const esc = value => String(value ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const iconName = (value, fallback = 'mdi:battery') => (/^mdi:[a-z0-9-]{2,70}$/.test(String(value || '')) ? value : fallback);
  const entId = id => (/^(sensor|binary_sensor)\.[a-z0-9_]+$/.test(String(id || '')) ? id : '');
  const sectionId = id => (/^[a-z][a-z0-9-]{0,59}$/.test(String(id || '')) ? id : '');
  const num = (value, fallback) => (value !== '' && value !== null && Number.isFinite(Number(value)) ? Number(value) : fallback);
  const pctText = v => `${Number(v.toFixed(1))}`;
  const finitePct = value => {
    if (typeof value !== 'string' && typeof value !== 'number') return null;
    if (String(value).trim() === '') return null;
    const n = Number(value);
    return Number.isFinite(n) && n >= 0 && n <= 100 ? n : null;
  };
  const isPreset = id => PRESETS.some(([p]) => p === id);
  const presetIcon = id => PRESETS.find(([p]) => p === id)?.[1] || 'mdi:battery';
  const presets = () => PRESETS.map(([id, ic]) => ({ id, name: '', icon: ic, entities: [], visible: true }));

  const normalize = input => {
    const raw = input && typeof input === 'object' && !Array.isArray(input) ? input : {};
    const incoming = Array.isArray(raw.sections) ? raw.sections : [];
    const seenSections = new Set(), seenEntities = new Set(), sections = [];
    for (const item of incoming.length ? incoming : presets()) {
      if (!item || typeof item !== 'object' || sections.length >= LIMIT) continue;
      const id = sectionId(item.id);
      if (!id || seenSections.has(id)) continue;
      seenSections.add(id);
      const ids = [];
      for (const e of Array.isArray(item.entities) ? item.entities : []) {
        const eid = entId(e);
        if (eid && !seenEntities.has(eid)) { ids.push(eid); seenEntities.add(eid); }
      }
      let name = String(item.name ?? '').trim().slice(0, 70);
      if (isPreset(id) && name === LEGACY_NAMES[id]) name = '';   // untouched 1.x default: follow the UI language
      sections.push({ id, name, icon: iconName(item.icon, presetIcon(id)), entities: ids, visible: item.visible !== false });
    }
    let title = String(raw.title ?? '').trim().slice(0, 80);
    if (LEGACY_TITLES.includes(title)) title = '';
    let low = Math.max(1, Math.min(100, Math.round(num(raw.low_threshold, 25))));
    let critical = Math.max(0, Math.min(99, Math.round(num(raw.critical_threshold, 10))));
    if (critical >= low) { low = 25; critical = 10; }
    const excluded = Array.isArray(raw.excluded_sections)
      ? raw.excluded_sections.map(sectionId).filter(id => id && seenSections.has(id))
      : (seenSections.has('smartphone') ? ['smartphone'] : []);
    return {
      type: `custom:${TAG}`,
      title,
      low_threshold: low,
      critical_threshold: critical,
      excluded_sections: [...new Set(excluded)],
      show_next: raw.show_next !== false,
      hide_empty: raw.hide_empty === true,
      show_unavailable: raw.show_unavailable !== false,
      sections,
    };
  };
  const sectionName = (s, t) => s.name || (isPreset(s.id) ? t(`p_${s.id}`) : t('e_new_section'));

  const battery = (hass, id) => {
    const state = hass?.states?.[id];
    const name = state?.attributes?.friendly_name || id;
    if (!state || ['unknown', 'unavailable', 'none', ''].includes(state.state)) return { id, name, value: null, kind: 'unavailable' };
    if (id.startsWith('binary_sensor.')) {
      // A binary battery indicator never gets an invented percentage.
      if (state.attributes?.device_class !== 'battery') return { id, name, value: null, kind: 'unavailable' };
      return { id, name, value: null, kind: state.state === 'on' ? 'low' : state.state === 'off' ? 'normal' : 'unavailable' };
    }
    const pct = finitePct(state.state);
    const isBattery = state.attributes?.device_class === 'battery' || state.attributes?.unit_of_measurement === '%';
    if (pct === null || !isBattery) return { id, name, value: null, kind: 'unavailable' };
    return { id, name, value: pct, kind: 'percentage' };
  };
  const classify = (b, cfg) => (b.kind === 'unavailable' ? 'unavailable' : b.kind === 'low' ? 'low' : b.kind === 'normal' ? 'normal'
    : b.value <= cfg.critical_threshold ? 'critical' : b.value <= cfg.low_threshold ? 'low' : 'normal');
  const RANK = { critical: 0, low: 1, normal: 2, unavailable: 3 };
  const DOT_ORDER = { normal: 0, low: 1, critical: 2, unavailable: 3 };
  const batteryIcon = (b, status) => {
    if (status === 'unavailable') return 'mdi:battery-unknown';
    if (b.kind !== 'percentage') return status === 'low' ? 'mdi:battery-alert' : 'mdi:battery';
    if (status === 'critical') return 'mdi:battery-alert-variant-outline';
    const step = Math.max(10, Math.min(100, Math.round(b.value / 10) * 10));
    return step === 100 ? 'mdi:battery' : `mdi:battery-${step}`;
  };
  const icon = (name, cls = '') => `<ha-icon class="${cls}" icon="${esc(iconName(name))}" aria-hidden="true"></ha-icon>`;
  const COLOR = { critical: 'var(--error-color, #db4437)', low: 'var(--warning-color, #ff9800)', normal: 'var(--success-color, #4caf50)', unavailable: 'var(--disabled-text-color, #bdbdbd)' };

  // ---------------------------------------------------------------- card
  const CARD_CSS = `
    :host{display:block}
    *,*::before,*::after{box-sizing:border-box}
    ha-card{overflow:hidden;color:var(--primary-text-color)}
    ha-icon{display:flex;align-items:center;justify-content:center}
    button{font:inherit;color:inherit}
    .hero{display:flex;flex-direction:column;align-items:center;padding:20px 16px 16px}
    .ring{position:relative;width:180px;height:180px;flex:none}
    .ring svg{width:100%;height:100%;transform:rotate(-90deg);display:block}
    .ring .track{stroke:var(--divider-color)}
    .ring .fill{transition:stroke-dashoffset .5s ease,stroke .3s}
    .center{position:absolute;inset:0;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:1px}
    .center ha-icon{--mdc-icon-size:30px;width:30px;height:30px}
    .value{font-size:40px;font-weight:400;line-height:1.1;font-variant-numeric:tabular-nums}
    .value small{font-size:18px;color:var(--secondary-text-color);margin-left:2px}
    .label{font-size:12.5px;line-height:1.25;color:var(--secondary-text-color);max-width:118px;text-align:center;overflow:hidden;
      display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow-wrap:anywhere;min-height:16px}
    .name{margin-top:12px;font-size:18px;font-weight:600;text-align:center;overflow-wrap:anywhere}
    .summary{padding:0 16px 14px;display:flex;flex-direction:column;gap:10px}
    .dots{display:flex;flex-wrap:wrap;justify-content:center;align-items:center;gap:5px;min-height:9px}
    .dots i{width:9px;height:9px;border-radius:50%;flex:none}
    .dots i.normal{background:${COLOR.normal};opacity:.28}.dots i.low{background:${COLOR.low}}
    .dots i.critical{background:${COLOR.critical}}.dots i.unavailable{background:${COLOR.unavailable};opacity:.6}
    .legend{display:flex;flex-wrap:wrap;justify-content:center;gap:6px}
    .pill{display:inline-flex;align-items:center;gap:6px;min-height:32px;padding:4px 10px;border-radius:999px;font-size:13px;white-space:nowrap;cursor:pointer;
      border:1px solid transparent;background:color-mix(in srgb,var(--primary-text-color) 5%,transparent)}
    .pill:hover:not(:disabled){background:color-mix(in srgb,var(--primary-text-color) 9%,transparent)}
    .pill:disabled{opacity:.5;cursor:default}
    .pill[aria-pressed="true"]{border-color:var(--primary-color);background:color-mix(in srgb,var(--primary-color) 12%,transparent)}
    .pill i{width:8px;height:8px;border-radius:50%;flex:none}
    .pill i.normal{background:${COLOR.normal}}.pill i.low{background:${COLOR.low}}.pill i.critical{background:${COLOR.critical}}.pill i.unavailable{background:${COLOR.unavailable}}
    .pill b{font-weight:600;font-variant-numeric:tabular-nums}
    .next{display:grid;grid-template-columns:36px minmax(0,1fr) auto;align-items:center;gap:10px;padding:8px 12px;border-radius:12px;
      background:color-mix(in srgb,var(--primary-text-color) 4%,transparent)}
    .next ha-icon{--mdc-icon-size:22px}
    .next-label{font-size:12px;color:var(--secondary-text-color)}
    .next-name,.row-name{font-size:14px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
    .pct{font-size:14px;font-variant-numeric:tabular-nums;white-space:nowrap}
    .c-normal{color:${COLOR.normal}}.c-low{color:${COLOR.low}}.c-critical{color:${COLOR.critical}}.c-unavailable{color:${COLOR.unavailable}}
    .list{border-top:1px solid var(--divider-color);padding:4px 0;max-height:320px;overflow-y:auto;overscroll-behavior:contain}
    .list-head{display:flex;align-items:center;gap:8px;padding:10px 16px 4px;font-size:13px;color:var(--secondary-text-color)}
    .list-head ha-icon{--mdc-icon-size:18px;color:var(--primary-color)}
    .row{display:grid;grid-template-columns:40px minmax(0,1fr) auto;align-items:center;gap:8px;padding:8px 16px}
    .row ha-icon{--mdc-icon-size:24px}
    .row ha-icon.c-normal{color:var(--state-icon-color)}
    .row-sub{font-size:12px;color:var(--secondary-text-color);overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
    .msg{padding:16px;text-align:center;color:var(--secondary-text-color);font-size:14px}
    .actions{display:flex;align-items:center;gap:4px;padding:6px 8px;border-top:1px solid var(--divider-color)}
    .sections{display:flex;gap:2px;overflow-x:auto;scrollbar-width:none;margin-left:auto;min-width:0}
    .sections::-webkit-scrollbar{display:none}
    .ibtn{position:relative;flex:none;display:flex;align-items:center;justify-content:center;width:40px;height:40px;border:0;border-radius:50%;
      background:none;color:var(--secondary-text-color);cursor:pointer;padding:0}
    .ibtn ha-icon{--mdc-icon-size:22px}
    .ibtn:hover{background:color-mix(in srgb,var(--primary-text-color) 6%,transparent)}
    .ibtn[aria-pressed="true"]{color:var(--primary-color)}
    .badge{position:absolute;top:7px;right:7px;width:8px;height:8px;border-radius:50%;background:${COLOR.low};
      border:2px solid var(--ha-card-background,var(--card-background-color,#fff));box-sizing:content-box}
    .badge.critical{background:${COLOR.critical}}
    :is(.pill,.ibtn):focus-visible{outline:2px solid var(--primary-color);outline-offset:1px}
    @media(prefers-reduced-motion:reduce){*{transition:none!important}}
  `;

  class BatteryInsightCard extends HTMLElement {
    static getStubConfig() { const { type, ...config } = normalize({}); return config; }
    static getConfigElement() { return document.createElement(EDITOR); }
    constructor() {
      super();
      this.attachShadow({ mode: 'open' });
      this._cfg = normalize({});
      this._hass = null;
      this._scope = 'all';
      this._list = false;
      this._filter = null;
      this._sig = '';
      this.shadowRoot.addEventListener('click', e => this._click(e));
    }
    setConfig(cfg) { this._cfg = normalize(cfg); this._sig = ''; this._render(); }
    set hass(hass) { this._hass = hass; this._render(); }
    getCardSize() { return this._list ? 9 : 6; }
    connectedCallback() { this._sig = ''; this._render(); }

    _shown() {
      return this._cfg.sections.filter(s => s.visible && (!this._cfg.hide_empty || s.entities.length));
    }
    _click(e) {
      const b = e.target.closest('button[data-act]');
      if (!b || b.disabled) return;
      const { act, id } = b.dataset;
      if (act === 'list') { this._list = !this._list; this._filter = null; }
      if (act === 'filter') {
        if (this._filter === id) { this._filter = null; this._list = false; } else { this._filter = id; this._list = true; }
      }
      if (act === 'scope') {
        this._filter = null;
        if (this._scope === id) { this._scope = 'all'; this._list = false; } else { this._scope = id; this._list = true; }
      }
      this._sig = '';
      this._render();
      const again = this.shadowRoot.querySelector(`button[data-act="${act}"]${id ? `[data-id="${CSS.escape(id)}"]` : ''}`);
      again?.focus({ preventScroll: true });
    }
    _render() {
      if (!this.isConnected) return;
      const cfg = this._cfg, hass = this._hass, t = translator(hass);
      const shown = this._shown();
      const ids = shown.flatMap(s => s.entities);
      // Re-render only when something visible changes: avoids flicker and keeps the list scroll position.
      const sig = JSON.stringify([t.lang, this._scope, this._list, this._filter, cfg,
        ids.map(id => { const s = hass?.states?.[id]; return s ? [s.state, s.attributes?.friendly_name] : null; })]);
      if (sig === this._sig) return;
      this._sig = sig;
      const listScroll = this.shadowRoot.querySelector('.list')?.scrollTop ?? 0;

      if (!shown.some(s => s.entities.length)) {
        this.shadowRoot.innerHTML = `<style>${CARD_CSS}</style><ha-card><div class="hero">
          ${this._ringHTML(null, 'unavailable', t)}<div class="name">${esc(cfg.title || t('title'))}</div></div>
          <div class="msg">${esc(t('empty'))}</div></ha-card>`;
        return;
      }
      if (this._scope !== 'all' && !shown.some(s => s.id === this._scope)) this._scope = 'all';
      const sec = shown.find(s => s.id === this._scope) || null;
      const keep = b => cfg.show_unavailable || classify(b, cfg) !== 'unavailable';
      const withSection = s => s.entities.map(id => ({ ...battery(hass, id), section: s.id })).filter(keep);
      const items = sec ? withSection(sec) : shown.flatMap(withSection);
      const count = { normal: 0, low: 0, critical: 0, unavailable: 0 };
      items.forEach(b => { count[classify(b, cfg)] += 1; });

      // Ring = lowest percentage. In the overview, excluded sections (e.g. phones) are left out.
      const ranked = items.filter(b => b.kind === 'percentage' && (sec || !cfg.excluded_sections.includes(b.section)))
        .sort((a, b) => a.value - b.value || a.name.localeCompare(b.name));
      const weakest = ranked[0] || null, next = ranked[1] || null;
      const wStatus = weakest ? classify(weakest, cfg) : 'unavailable';

      const pills = [['normal', count.normal, 'regular', 'f_regular'], ['low', count.low, 'low', 'f_low'],
        ['critical', count.critical, 'critical', 'f_critical']];
      if (cfg.show_unavailable) pills.push(['unavailable', count.unavailable, null, 'f_na']);
      const pillsHTML = pills.map(([k, n, word, fname]) => {
        const label = word ? t.n(word, n) : t('na');
        return `<button class="pill" data-act="filter" data-id="${k}" ${n ? '' : 'disabled'} aria-pressed="${this._filter === k}"
          aria-label="${esc(t('show_filter', { name: `${t(fname)} (${n})` }))}"><i class="${k}"></i><b>${n}</b>${esc(label)}</button>`;
      }).join('');
      const dots = [...items].map(b => classify(b, cfg)).sort((a, b) => DOT_ORDER[a] - DOT_ORDER[b]);

      let listHTML = '';
      if (this._list) {
        const listed = (this._filter ? items.filter(b => classify(b, cfg) === this._filter) : items)
          .sort((a, b) => RANK[classify(a, cfg)] - RANK[classify(b, cfg)] || (a.value ?? 101) - (b.value ?? 101) || a.name.localeCompare(b.name));
        const fname = { normal: 'f_regular', low: 'f_low', critical: 'f_critical', unavailable: 'f_na' }[this._filter];
        const head = `${sec ? sectionName(sec, t) : t('all')}${fname ? ` · ${t(fname)}` : ''} · ${listed.length} ${t.n('device', listed.length)}`;
        listHTML = `<div class="list"><div class="list-head">${icon(sec ? sec.icon : 'mdi:format-list-bulleted')}<span>${esc(head)}</span></div>
          ${listed.length ? listed.map(b => {
            const st = classify(b, cfg);
            const sub = t({ critical: 's_critical', low: 's_low', normal: 's_ok', unavailable: 's_na' }[st])
              + (sec ? '' : ` · ${sectionName(shown.find(s => s.id === b.section), t)}`);
            const val = b.kind === 'percentage' ? `${pctText(b.value)}%` : st === 'unavailable' ? t('na') : st === 'low' ? t('s_low') : t('ok');
            return `<div class="row">${icon(batteryIcon(b, st), `c-${st}`)}<div style="min-width:0"><div class="row-name">${esc(b.name)}</div>
              <div class="row-sub">${esc(sub)}</div></div><span class="pct c-${st === 'normal' ? 'none' : st}">${esc(val)}</span></div>`;
          }).join('') : `<div class="msg">${esc(t('none'))}</div>`}</div>`;
      }

      const nStatus = next ? classify(next, cfg) : '';
      this.shadowRoot.innerHTML = `<style>${CARD_CSS}</style><ha-card>
        <div class="hero">${this._ringHTML(weakest, wStatus, t)}<div class="name">${esc(sec ? sectionName(sec, t) : (cfg.title || t('title')))}</div></div>
        <div class="summary">
          <div class="dots" role="img" aria-label="${esc(pills.map(([k, n, word]) => `${n} ${word ? t.n(word, n) : t('na')}`).join(', '))}">
            ${dots.map(k => `<i class="${k}"></i>`).join('')}</div>
          <div class="legend">${pillsHTML}</div>
          ${cfg.show_next && next && !this._list ? `<div class="next">${icon(batteryIcon(next, nStatus), `c-${nStatus}`)}
            <div style="min-width:0"><div class="next-label">${esc(t('next'))}</div><div class="next-name">${esc(next.name)}</div></div>
            <span class="pct c-${nStatus === 'normal' ? 'none' : nStatus}">${pctText(next.value)}%</span></div>` : ''}
        </div>
        ${listHTML}
        <div class="actions">
          <button class="ibtn" data-act="list" aria-pressed="${this._list && !this._filter}" aria-label="${esc(this._list ? t('hide_list') : t('show_all'))}"
            title="${esc(this._list ? t('hide_list') : t('show_all'))}">${icon('mdi:format-list-bulleted')}</button>
          <div class="sections">${shown.map(s => {
            const st = s.entities.map(id => classify(battery(hass, id), cfg));
            const badge = st.includes('critical') ? 'critical' : st.includes('low') ? 'low' : '';
            const nm = sectionName(s, t);
            return `<button class="ibtn" data-act="scope" data-id="${esc(s.id)}" aria-pressed="${this._scope === s.id}" aria-label="${esc(nm)}" title="${esc(nm)}">
              ${icon(s.icon)}${badge ? `<span class="badge ${badge}"></span>` : ''}</button>`;
          }).join('')}</div>
        </div></ha-card>`;
      const list = this.shadowRoot.querySelector('.list');
      if (list && listScroll) list.scrollTop = listScroll;
    }
    _ringHTML(w, status, t) {
      const R = 78, C = 2 * Math.PI * R, val = w ? w.value : 0;
      return `<div class="ring" role="img" aria-label="${esc(w ? `${t('weakest')}: ${w.name} ${pctText(w.value)}%` : t('no_data'))}">
        <svg viewBox="0 0 180 180"><circle class="track" cx="90" cy="90" r="${R}" fill="none" stroke-width="10"/>
          ${w ? `<circle class="fill" cx="90" cy="90" r="${R}" fill="none" stroke-width="10" stroke-linecap="round" stroke="${COLOR[status]}"
            stroke-dasharray="${C}" stroke-dashoffset="${C * (1 - val / 100)}"/>` : ''}</svg>
        <div class="center">${icon(w ? batteryIcon(w, status) : 'mdi:battery-unknown', `c-${status}`)}
          <div class="value">${w ? pctText(w.value) : '—'}${w ? '<small>%</small>' : ''}</div>
          <div class="label">${esc(w ? w.name : t('no_data'))}</div></div></div>`;
    }
  }

  // ---------------------------------------------------------------- editor
  const EDIT_CSS = `
    :host{display:block}
    *,*::before,*::after{box-sizing:border-box}
    button{font:inherit}
    .tabs{display:flex;border-bottom:1px solid var(--divider-color);margin:0 0 16px;overflow-x:auto}
    .tab{flex:none;min-height:48px;padding:12px 16px;border:0;border-bottom:2px solid transparent;background:none;cursor:pointer;
      font-size:14px;font-weight:500;color:var(--secondary-text-color)}
    .tab[aria-selected="true"]{color:var(--primary-color);border-bottom-color:var(--primary-color)}
    .help{font-size:13px;line-height:1.45;color:var(--secondary-text-color);margin:0 0 12px}
    .err{color:var(--error-color);font-size:13px;margin:8px 0 12px}
    .xp{border:1px solid var(--divider-color);border-radius:12px;margin:0 0 10px;overflow:hidden}
    .xp-h{display:flex;align-items:center;gap:12px;width:100%;min-height:52px;padding:12px 14px;border:0;background:none;cursor:pointer;text-align:left;color:var(--primary-text-color)}
    .xp-h ha-icon{color:var(--state-icon-color)}
    .xp-h .n{flex:1;min-width:0;font-size:15px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
    .xp-h .c{font-size:13px;color:var(--secondary-text-color);white-space:nowrap}
    .xp-h .chev{color:var(--secondary-text-color);transition:transform .2s}
    .xp.open .chev{transform:rotate(180deg)}
    .xp.off .n{color:var(--secondary-text-color)}
    .xp-b{padding:8px 14px 12px;border-top:1px solid var(--divider-color)}
    .sub{font-size:14px;font-weight:500;margin:12px 0 4px}
    .ent{display:flex;align-items:center;gap:12px;padding:6px 0;border-bottom:1px solid var(--divider-color)}
    .ent ha-icon{color:var(--state-icon-color);flex:none}
    .ent .nm{flex:1;min-width:0}
    .ent .nm b{display:block;font-weight:400;font-size:14px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
    .ent .nm small{display:block;font-size:12px;color:var(--secondary-text-color);overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
    .ent .v{font-size:14px;color:var(--secondary-text-color);font-variant-numeric:tabular-nums}
    .ibtn{display:flex;align-items:center;justify-content:center;flex:none;width:40px;height:40px;border:0;border-radius:50%;background:none;cursor:pointer;color:var(--secondary-text-color)}
    .ibtn:hover{background:color-mix(in srgb,var(--primary-text-color) 7%,transparent)}
    .ibtn:disabled{opacity:.35;cursor:default}
    .picker{margin-top:10px}
    .tools{display:flex;flex-wrap:wrap;align-items:center;gap:6px;margin-top:10px}
    .tools .sp{flex:1}
    .btn{display:inline-flex;align-items:center;gap:8px;min-height:40px;padding:0 16px;border-radius:20px;cursor:pointer;font-size:14px;font-weight:500;
      border:1px solid var(--divider-color);background:none;color:var(--primary-color)}
    .btn.fill{background:var(--primary-color);border-color:var(--primary-color);color:var(--text-primary-color,#fff)}
    .btn.danger{color:var(--error-color)}
    .btn ha-icon{--mdc-icon-size:18px}
    .find{margin:16px 0 4px;padding:14px;border-radius:12px;background:color-mix(in srgb,var(--primary-color) 8%,transparent)}
    .find h3{margin:0 0 4px;font-size:15px;font-weight:500}
    .find .row{display:flex;flex-wrap:wrap;align-items:center;gap:10px;padding:8px 0;border-top:1px solid var(--divider-color)}
    .find .row .nm{flex:1 1 140px;min-width:0}
    .find select{font:inherit;font-size:14px;padding:8px;border-radius:8px;border:1px solid var(--divider-color);
      background:var(--card-background-color);color:var(--primary-text-color);max-width:180px}
    :is(.tab,.xp-h,.ibtn,.btn):focus-visible{outline:2px solid var(--primary-color);outline-offset:1px}
  `;

  class BatteryInsightCardEditor extends HTMLElement {
    constructor() {
      super();
      this.attachShadow({ mode: 'open' });
      this._cfg = normalize({});
      this._hass = null;
      this._tab = 'general';
      this._open = null;
      this._find = false;
      this._err = '';
      this._ready = !!customElements.get('ha-form');
      this.shadowRoot.addEventListener('click', e => this._click(e));
    }
    set hass(hass) {
      const first = !this._hass || langOf(this._hass) !== langOf(hass);
      this._hass = hass;
      if (first) { this._render(); return; }
      this.shadowRoot.querySelectorAll('ha-form,ha-selector').forEach(el => { el.hass = hass; });
    }
    setConfig(raw) {
      const c = normalize(raw);
      if (JSON.stringify(c) === JSON.stringify(this._cfg) && this.shadowRoot.querySelector('.tabs')) return;
      this._cfg = c;
      this._render();
    }
    connectedCallback() { this._render(); this._loadHaComponents(); }
    // ha-form / ha-selector are loaded lazily by Home Assistant: opening a built-in card editor loads them.
    async _loadHaComponents() {
      if (this._ready) return;
      try {
        const helpers = await window.loadCardHelpers?.();
        const card = await helpers?.createCardElement?.({ type: 'entities', entities: [] });
        await card?.constructor?.getConfigElement?.();
      } catch (e) { /* the editor still works once Home Assistant has loaded its own components */ }
      await customElements.whenDefined('ha-form').catch(() => {});
      this._ready = true;
      this._render();
    }
    _emit() {
      this.dispatchEvent(new CustomEvent('config-changed', { detail: { config: JSON.parse(JSON.stringify(this._cfg)) }, bubbles: true, composed: true }));
    }
    _save(cfg, rerender = true) { this._cfg = normalize(cfg); this._emit(); if (rerender) this._render(); }
    _section(id, fn) { this._save({ ...this._cfg, sections: this._cfg.sections.map(s => (s.id === id ? fn(s) : s)) }); }
    _assigned() { return new Set(this._cfg.sections.flatMap(s => s.entities)); }
    _unassigned() {
      const used = this._assigned();
      return Object.values(this._hass?.states || {})
        .filter(s => s.attributes?.device_class === 'battery' && entId(s.entity_id) && !used.has(s.entity_id))
        .sort((a, b) => String(a.attributes?.friendly_name || a.entity_id).localeCompare(String(b.attributes?.friendly_name || b.entity_id)));
    }
    _form(schema, data, onChange, t) {
      const form = document.createElement('ha-form');
      form.hass = this._hass;
      form.schema = schema;
      form.data = data;
      form.computeLabel = s => s.label || s.name;
      form.computeHelper = s => s.helper || '';
      // ha-form does not update its own data: keep it in sync, or the next change would drop this one.
      form.addEventListener('value-changed', e => { e.stopPropagation(); form.data = e.detail.value; onChange(e.detail.value, form); });
      return form;
    }
    _render() {
      if (!this.isConnected) return;
      const t = translator(this._hass), c = this._cfg;
      const tabs = [['general', 'tab_general'], ['sections', 'tab_sections'], ['thresholds', 'tab_thresholds']];
      let body = '';
      if (!this._ready) body = `<p class="help">${esc(t('e_loading'))}</p>`;
      else if (this._tab === 'general') body = '<div data-slot="general"></div>';
      else if (this._tab === 'thresholds') body = `<p class="help">${esc(t('e_thr_help'))}</p><div data-slot="thresholds"></div>${this._err ? `<div class="err" role="alert">${esc(this._err)}</div>` : ''}`;
      else body = this._sectionsHTML(t);
      this.shadowRoot.innerHTML = `<style>${EDIT_CSS}</style>
        <div class="tabs" role="tablist">${tabs.map(([id, key]) => `<button class="tab" role="tab" data-tab="${id}" aria-selected="${this._tab === id}">${esc(t(key))}</button>`).join('')}</div>
        ${body}`;
      if (!this._ready) return;

      const general = this.shadowRoot.querySelector('[data-slot="general"]');
      if (general) {
        general.appendChild(this._form([
          { name: 'title', label: t('e_title'), selector: { text: {} } },
          { name: 'excluded_sections', label: t('e_excluded'), helper: t('e_excluded_help'),
            selector: { select: { multiple: true, mode: 'list', options: c.sections.map(s => ({ value: s.id, label: sectionName(s, t) })) } } },
          { name: 'show_next', label: t('e_show_next'), selector: { boolean: {} } },
          { name: 'hide_empty', label: t('e_hide_empty'), selector: { boolean: {} } },
          { name: 'show_unavailable', label: t('e_show_na'), selector: { boolean: {} } },
        ], { title: c.title || t('title'), excluded_sections: c.excluded_sections, show_next: c.show_next, hide_empty: c.hide_empty, show_unavailable: c.show_unavailable },
        v => {
          const title = String(v.title ?? '').trim();
          this._save({ ...this._cfg, ...v, title: title === t('title') ? '' : title }, false);
        }, t));
      }
      const thresholds = this.shadowRoot.querySelector('[data-slot="thresholds"]');
      if (thresholds) {
        thresholds.appendChild(this._form([
          { name: 'low_threshold', label: t('e_low'), selector: { number: { min: 1, max: 100, step: 1, mode: 'slider', unit_of_measurement: '%' } } },
          { name: 'critical_threshold', label: t('e_critical'), selector: { number: { min: 0, max: 99, step: 1, mode: 'slider', unit_of_measurement: '%' } } },
        ], { low_threshold: c.low_threshold, critical_threshold: c.critical_threshold }, v => {
          const low = Math.round(num(v.low_threshold, c.low_threshold)), crit = Math.round(num(v.critical_threshold, c.critical_threshold));
          if (crit >= low) { this._err = t('e_err_thr'); this._render(); return; }
          const had = !!this._err;
          this._err = '';
          this._save({ ...this._cfg, low_threshold: low, critical_threshold: crit }, had);
        }, t));
      }
      this.shadowRoot.querySelectorAll('[data-sform]').forEach(slot => {
        const s = c.sections.find(x => x.id === slot.dataset.sform);
        if (!s) return;
        slot.appendChild(this._form([
          { name: 'visible', label: t('e_visible'), selector: { boolean: {} } },
          { name: 'name', label: t('e_name'), selector: { text: {} } },
          { name: 'icon', label: t('e_icon'), selector: { icon: {} } },
        ], { visible: s.visible, name: sectionName(s, t), icon: s.icon }, v => {
          const name = String(v.name ?? '').trim();
          const defaultName = isPreset(s.id) ? t(`p_${s.id}`) : '';
          const next = this._cfg.sections.map(x => (x.id === s.id ? { ...x, visible: v.visible !== false, icon: iconName(v.icon, x.icon),
            name: !name || name === defaultName ? (isPreset(s.id) ? '' : x.name) : name } : x));
          // No full re-render while typing (it would steal the focus): only the panel header is refreshed.
          this._save({ ...this._cfg, sections: next }, false);
          const sec = this._cfg.sections.find(x => x.id === s.id), head = slot.closest('.xp');
          if (sec && head) {
            head.classList.toggle('off', !sec.visible);
            head.querySelector('.xp-h .n').textContent = sectionName(sec, t);
            head.querySelector('.xp-h ha-icon')?.setAttribute('icon', sec.icon);
            head.querySelector('.xp-h .c').textContent = sec.visible ? t.n('e_count', sec.entities.length) : t('e_hidden');
          }
        }, t));
      });
      this.shadowRoot.querySelectorAll('[data-picker]').forEach(slot => {
        const sel = document.createElement('ha-selector');
        sel.hass = this._hass;
        sel.label = t('e_add_sensor');
        sel.selector = { entity: { filter: { domain: ['sensor', 'binary_sensor'], device_class: 'battery' }, exclude_entities: [...this._assigned()] } };
        sel.value = '';
        sel.addEventListener('value-changed', e => { e.stopPropagation(); this._add(slot.dataset.picker, e.detail?.value, t); });
        slot.appendChild(sel);
      });
    }
    _sectionsHTML(t) {
      const c = this._cfg, states = this._hass?.states || {};
      const rows = c.sections.map((s, i) => {
        const open = this._open === s.id;
        const count = s.visible ? t.n('e_count', s.entities.length) : t('e_hidden');
        return `<div class="xp ${open ? 'open' : ''} ${s.visible ? '' : 'off'}">
          <button class="xp-h" data-open="${esc(s.id)}" aria-expanded="${open}">${icon(s.icon)}<span class="n">${esc(sectionName(s, t))}</span>
            <span class="c">${esc(count)}</span>${icon('mdi:chevron-down', 'chev')}</button>
          ${open ? `<div class="xp-b"><div data-sform="${esc(s.id)}"></div>
            <div class="sub">${esc(t('e_sensors'))}</div>
            ${s.entities.length ? s.entities.map(id => {
              const st = states[id], b = battery(this._hass, id), kind = classify(b, c);
              const v = b.kind === 'percentage' ? `${pctText(b.value)}%` : kind === 'unavailable' ? t('na') : kind === 'low' ? t('s_low') : t('ok');
              return `<div class="ent">${icon(batteryIcon(b, kind))}<div class="nm"><b>${esc(st?.attributes?.friendly_name || id)}</b><small>${esc(id)}</small></div>
                <span class="v">${esc(v)}</span><button class="ibtn" data-remove="${esc(s.id)}" data-entity="${esc(id)}" aria-label="${esc(t('e_remove'))} ${esc(id)}"
                title="${esc(t('e_remove'))}">${icon('mdi:close')}</button></div>`;
            }).join('') : `<p class="help" style="margin:8px 0">${esc(t('e_no_sensors'))}</p>`}
            <div class="picker" data-picker="${esc(s.id)}"></div>
            <div class="tools">
              <button class="ibtn" data-move="${esc(s.id)}" data-step="-1" ${i === 0 ? 'disabled' : ''} aria-label="${esc(t('e_up'))}" title="${esc(t('e_up'))}">${icon('mdi:arrow-up')}</button>
              <button class="ibtn" data-move="${esc(s.id)}" data-step="1" ${i === c.sections.length - 1 ? 'disabled' : ''} aria-label="${esc(t('e_down'))}" title="${esc(t('e_down'))}">${icon('mdi:arrow-down')}</button>
              <span class="sp"></span>
              ${isPreset(s.id) ? '' : `<button class="btn danger" data-delete="${esc(s.id)}">${icon('mdi:delete-outline')}${esc(t('e_remove_section'))}</button>`}
            </div></div>` : ''}</div>`;
      }).join('');
      const un = this._find ? this._unassigned() : [];
      const find = this._find ? `<div class="find"><h3>${esc(t('e_unassigned'))}</h3><p class="help" style="margin:0 0 6px">${esc(t('e_unassigned_help'))}</p>
        ${un.length ? un.map(st => {
          const b = battery(this._hass, st.entity_id), kind = classify(b, c);
          const v = b.kind === 'percentage' ? `${pctText(b.value)}%` : kind === 'unavailable' ? t('na') : kind === 'low' ? t('s_low') : t('ok');
          return `<div class="row">${icon(batteryIcon(b, kind))}<div class="nm"><div>${esc(st.attributes?.friendly_name || st.entity_id)}</div>
            <small style="color:var(--secondary-text-color)">${esc(v)}</small></div>
            <select data-dest="${esc(st.entity_id)}" aria-label="${esc(t('tab_sections'))}">${c.sections.map(s => `<option value="${esc(s.id)}">${esc(sectionName(s, t))}</option>`).join('')}</select>
            <button class="btn fill" data-assign="${esc(st.entity_id)}">${esc(t('e_add'))}</button></div>`;
        }).join('') : `<p class="help" style="margin:6px 0 0">${esc(t('e_all_assigned'))}</p>`}</div>` : '';
      return `<p class="help">${esc(t('e_sections_help'))}</p>${rows}
        ${this._err ? `<div class="err" role="alert">${esc(this._err)}</div>` : ''}
        <div class="tools">
          <button class="btn" data-add-section ${c.sections.length >= LIMIT ? 'disabled' : ''}>${icon('mdi:plus')}${esc(t('e_add_section'))}</button>
          <button class="btn" data-find aria-expanded="${this._find}">${icon('mdi:battery-sync-outline')}${esc(t('e_find'))}</button>
        </div>${find}`;
    }
    _add(sectionIdValue, raw, t) {
      const eid = entId(raw);
      if (!eid) { if (raw) { this._err = t('e_err_invalid'); this._render(); } return; }
      if (this._assigned().has(eid)) { this._err = t('e_err_dup'); this._render(); return; }
      const st = this._hass?.states?.[eid];
      if (st && st.attributes?.device_class !== 'battery') { this._err = t('e_err_invalid'); this._render(); return; }
      this._err = '';
      this._open = sectionIdValue;
      this._section(sectionIdValue, s => ({ ...s, entities: [...s.entities, eid] }));
    }
    _click(e) {
      const b = e.target.closest('button');
      if (!b || b.disabled) return;
      const t = translator(this._hass);
      if (b.dataset.tab) { this._tab = b.dataset.tab; this._err = ''; this._render(); return; }
      if (b.dataset.open) { this._open = this._open === b.dataset.open ? null : b.dataset.open; this._err = ''; this._render(); return; }
      if (b.dataset.remove) {
        const id = b.dataset.remove, eid = b.dataset.entity;
        this._open = id; this._err = '';
        this._section(id, s => ({ ...s, entities: s.entities.filter(x => x !== eid) }));
        return;
      }
      if (b.dataset.move) {
        const list = [...this._cfg.sections], i = list.findIndex(x => x.id === b.dataset.move), j = i + Number(b.dataset.step);
        if (i < 0 || j < 0 || j >= list.length) return;
        [list[i], list[j]] = [list[j], list[i]];
        this._open = b.dataset.move;
        this._save({ ...this._cfg, sections: list });
        return;
      }
      if (b.dataset.delete) {
        const id = b.dataset.delete;
        if (isPreset(id) || !window.confirm(t('e_confirm'))) return;
        this._open = null;
        this._save({ ...this._cfg, sections: this._cfg.sections.filter(s => s.id !== id),
          excluded_sections: this._cfg.excluded_sections.filter(x => x !== id) });
        return;
      }
      if (b.hasAttribute('data-add-section')) {
        let n = 1, id = 'sezione-1';
        while (this._cfg.sections.some(s => s.id === id)) id = `sezione-${++n}`;
        this._open = id;
        this._save({ ...this._cfg, sections: [...this._cfg.sections, { id, name: t('e_new_section'), icon: 'mdi:battery', entities: [], visible: true }] });
        return;
      }
      if (b.hasAttribute('data-find')) { this._find = !this._find; this._render(); return; }
      if (b.dataset.assign) {
        const eid = b.dataset.assign;
        const dest = this.shadowRoot.querySelector(`select[data-dest="${CSS.escape(eid)}"]`)?.value;
        if (dest) this._add(dest, eid, t);
      }
    }
  }

  if (!customElements.get(TAG)) customElements.define(TAG, BatteryInsightCard);
  if (!customElements.get(EDITOR)) customElements.define(EDITOR, BatteryInsightCardEditor);
  window.customCards = window.customCards || [];
  if (!window.customCards.some(x => x.type === TAG)) {
    window.customCards.push({ type: TAG, name: 'Battery Insight Card', description: 'Lowest battery at a glance, with configurable sections and alerts.', preview: true });
  }
  console.info(`%c BATTERY INSIGHT CARD %c ${VERSION} `, 'color:#fff;background:#4caf50;font-weight:600', 'color:#4caf50;background:transparent');
})();

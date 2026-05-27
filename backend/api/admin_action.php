<?php

declare(strict_types=1);

require_once __DIR__ . '/../lib/bootstrap.php';

mh_require_method('POST');
$admin = mh_require_admin();
$pdo = mh_db();

$action = mh_input_string('action', 80);
$subjectType = mh_input_string('subject_type', 40);
$subjectId = (int)($_POST['subject_id'] ?? 0);
$notes = mh_input_string('notes', 1000, false);

if ($subjectId <= 0) {
    mh_json(['ok' => false, 'error' => 'subject_id is required'], 422);
}

$pdo->beginTransaction();

try {
    if ($subjectType === 'user') {
        if ($action === 'make_admin') {
            $stmt = $pdo->prepare("UPDATE users SET role = 'admin' WHERE id = :id");
        } elseif (in_array($action, ['pending', 'active', 'suspended', 'removed'], true)) {
            $stmt = $pdo->prepare('UPDATE users SET account_status = :status WHERE id = :id');
            $stmt->bindValue(':status', $action);
        } else {
            mh_json(['ok' => false, 'error' => 'Unsupported user action'], 422);
        }
        $stmt->bindValue(':id', $subjectId, PDO::PARAM_INT);
        $stmt->execute();
    } elseif ($subjectType === 'maker') {
        if (!in_array($action, ['pending', 'approved', 'suspended', 'removed'], true)) {
            mh_json(['ok' => false, 'error' => 'Unsupported maker action'], 422);
        }
        $stmt = $pdo->prepare('UPDATE maker_profiles SET approval_status = :status, is_active = :active WHERE id = :id');
        $stmt->execute([
            'status' => $action,
            'active' => $action === 'approved' ? 1 : 0,
            'id' => $subjectId,
        ]);
    } elseif ($subjectType === 'review') {
        if ($action === 'hold') {
            $status = 'pending';
        } elseif (in_array($action, ['published', 'hidden', 'disputed'], true)) {
            $status = $action;
        } else {
            mh_json(['ok' => false, 'error' => 'Unsupported review action'], 422);
        }
        $stmt = $pdo->prepare('UPDATE reviews SET moderation_status = :status, held_by_admin_id = :admin_id WHERE id = :id');
        $stmt->execute([
            'status' => $status,
            'admin_id' => $admin['id'],
            'id' => $subjectId,
        ]);
    } else {
        mh_json(['ok' => false, 'error' => 'Unsupported subject type'], 422);
    }

    $audit = $pdo->prepare(
        'INSERT INTO admin_audit_log (admin_user_id, action, subject_type, subject_id, notes)
         VALUES (:admin_user_id, :action, :subject_type, :subject_id, :notes)'
    );
    $audit->execute([
        'admin_user_id' => $admin['id'],
        'action' => $action,
        'subject_type' => $subjectType,
        'subject_id' => $subjectId,
        'notes' => $notes,
    ]);

    $pdo->commit();
    mh_json(['ok' => true]);
} catch (Throwable $exception) {
    $pdo->rollBack();
    throw $exception;
}

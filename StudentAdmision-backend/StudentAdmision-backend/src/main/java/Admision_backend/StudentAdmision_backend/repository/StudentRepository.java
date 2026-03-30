package Admision_backend.StudentAdmision_backend.repository;

import org.springframework.data.jpa.repository.JpaRepository;

import Admision_backend.StudentAdmision_backend.entity.Student;

public interface StudentRepository extends JpaRepository<Student, Long> {
}
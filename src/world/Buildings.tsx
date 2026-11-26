import AboutBuilding from './locations/AboutBuilding'
import SkillsLab from './locations/SkillsLab'
import ProjectsExhibit from './locations/ProjectsExhibit'
import AchievementsGallery from './locations/AchievementsGallery'
import ContactTower from './locations/ContactTower'
import NeuralDome from './locations/NeuralDome'

export default function Buildings() {
  return (
    <group name="world-buildings">
      <AboutBuilding />
      <SkillsLab />
      <ProjectsExhibit />
      <AchievementsGallery />
      <ContactTower />
      <NeuralDome />
    </group>
  )
}

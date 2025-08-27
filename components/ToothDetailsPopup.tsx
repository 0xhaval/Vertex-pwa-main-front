'use client';

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Textarea } from '@/components/ui/textarea';
import { X } from 'lucide-react';

interface ToothDetailsPopupProps {
  selectedTeeth: number[];
  onSubmit: (details: any) => void;
  onClose: () => void;
  existingData?: any;
}

export default function ToothDetailsPopup({ 
  selectedTeeth,
  onSubmit, 
  onClose, 
  existingData 
}: ToothDetailsPopupProps) {
  const [details, setDetails] = useState({
    description: existingData?.description || '',
    productType: existingData?.productType || '',
    shadeGuide: existingData?.shadeGuide || '',
    section: existingData?.section || '',
    pfmLaser: existingData?.pfmLaser || false,
    temporary: existingData?.temporary || false,
    inlayOnlay: existingData?.inlayOnlay || false,
    eMaxPress: existingData?.eMaxPress || false,
    zirconFullAnatomy: existingData?.zirconFullAnatomy || false,
    zirconLayered: existingData?.zirconLayered || false,
    eMax: existingData?.eMax || false,
    zirconPremium: existingData?.zirconPremium || false,
    zirconHtMultilayer: existingData?.zirconHtMultilayer || false,
    orthoRetainer: existingData?.orthoRetainer || false,
    nightGuard: existingData?.nightGuard || false,
    postAndCore: existingData?.postAndCore || false,
    eMaxSuprem: existingData?.eMaxSuprem || false,
    zirconPrettauAnterior: existingData?.zirconPrettauAnterior || false,
    zirconFacingEMax: existingData?.zirconFacingEMax || false,
    ...existingData
  });

  const handleInputChange = (field: string, value: any) => {
    setDetails((prev: any) => ({
      ...prev,
      [field]: value
    }));
  };

  const handleSubmit = () => {
    onSubmit(details);
  };

  // Color mapping for different procedures
  const getColorForProcedure = (procedure: string) => {
    const colorMap: { [key: string]: string } = {
      'zirconFullAnatomy': '#87CEEB', // Light blue
      'zirconFacingEMax': '#FFD700', // Yellow
      'inlayOnlay': '#98FB98', // Light green
      'pfmLaser': '#F08080', // Light coral
      'orthoRetainer': '#4169E1', // Royal blue
      'nightGuard': '#8A2BE2', // Blue violet
      'postAndCore': '#FF6347', // Tomato
      'eMaxSuprem': '#00CED1', // Dark turquoise
      'eMaxPress': '#D3D3D3', // Light gray
      'zirconPrettauAnterior': '#DEB887', // Burlywood
    };
    return colorMap[procedure] || '#E5E7EB';
  };
  return (
    <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4">
      <Card className="w-full max-w-md max-h-[90vh] overflow-y-auto">
        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-4">
          <CardTitle className="text-lg">
            تفاصيل الأسنان المختارة ({selectedTeeth.join(', ')})
          </CardTitle>
          <Button variant="ghost" size="sm" onClick={onClose}>
            <X className="w-4 h-4" />
          </Button>
        </CardHeader>
        
        <CardContent className="space-y-4">
          {/* Description */}
          <div className="space-y-2">
            <Label className="text-right">الوصف</Label>
            <Textarea
              placeholder="أدخل الوصف"
              value={details.description}
              onChange={(e) => handleInputChange('description', e.target.value)}
              className="text-right"
              rows={3}
            />
          </div>

          {/* Product Type */}
          <div className="space-y-2">
            <Label className="text-right">نوع المنتج</Label>
            <Select 
              value={details.productType} 
              onValueChange={(value) => handleInputChange('productType', value)}
            >
              <SelectTrigger className="text-right">
                <SelectValue placeholder="اختر نوع المنتج" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="crown">تاج</SelectItem>
                <SelectItem value="bridge">جسر</SelectItem>
                <SelectItem value="veneer">قشرة</SelectItem>
                <SelectItem value="inlay">حشوة داخلية</SelectItem>
              </SelectContent>
            </Select>
          </div>

          {/* Shade Guide */}
          <div className="space-y-2">
            <Label className="text-right">دليل الألوان</Label>
            <Select 
              value={details.shadeGuide} 
              onValueChange={(value) => handleInputChange('shadeGuide', value)}
            >
              <SelectTrigger className="text-right">
                <SelectValue placeholder="ND Shade Guide" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="A1">A1</SelectItem>
                <SelectItem value="A2">A2</SelectItem>
                <SelectItem value="A3">A3</SelectItem>
                <SelectItem value="B1">B1</SelectItem>
                <SelectItem value="B2">B2</SelectItem>
                <SelectItem value="C1">C1</SelectItem>
              </SelectContent>
            </Select>
          </div>

          {/* Section */}
          <div className="space-y-2">
            <Label className="text-right">القسم</Label>
            <Input
              placeholder="أدخل القسم"
              value={details.section}
              onChange={(e) => handleInputChange('section', e.target.value)}
              className="text-right"
            />
          </div>

          {/* Checkboxes Grid */}
          <div className="space-y-3">
            <div className="grid grid-cols-2 gap-3">
              <Label className="flex items-center space-x-2 space-x-reverse text-sm">
                <input
                  type="checkbox"
                  checked={details.pfmLaser}
                  onChange={(e) => handleInputChange('pfmLaser', e.target.checked)}
                />
                <span>PFM laser</span>
              </Label>
              
              <Label className="flex items-center space-x-2 space-x-reverse text-sm">
                <input
                  type="checkbox"
                  checked={details.temporary}
                  onChange={(e) => handleInputChange('temporary', e.target.checked)}
                />
                <span>Temporary</span>
              </Label>
              
              <Label className="flex items-center space-x-2 space-x-reverse text-sm">
                <input
                  type="checkbox"
                  checked={details.inlayOnlay}
                  onChange={(e) => handleInputChange('inlayOnlay', e.target.checked)}
                />
                <span>Inlay&Onlay</span>
              </Label>
              
              <Label className="flex items-center space-x-2 space-x-reverse text-sm">
                <input
                  type="checkbox"
                  checked={details.eMaxPress}
                  onChange={(e) => handleInputChange('eMaxPress', e.target.checked)}
                />
                <span>e-max press</span>
              </Label>
              
              <Label className="flex items-center space-x-2 space-x-reverse text-sm">
                <input
                  type="checkbox"
                  checked={details.zirconFullAnatomy}
                  onChange={(e) => handleInputChange('zirconFullAnatomy', e.target.checked)}
                />
                <span>Zircon full anatomy</span>
              </Label>
              
              <Label className="flex items-center space-x-2 space-x-reverse text-sm">
                <input
                  type="checkbox"
                  checked={details.zirconLayered}
                  onChange={(e) => handleInputChange('zirconLayered', e.target.checked)}
                />
                <span>Zircon layered</span>
              </Label>
              
              <Label className="flex items-center space-x-2 space-x-reverse text-sm">
                <input
                  type="checkbox"
                  checked={details.eMax}
                  onChange={(e) => handleInputChange('eMax', e.target.checked)}
                />
                <span>e-max</span>
              </Label>
              
              <Label className="flex items-center space-x-2 space-x-reverse text-sm">
                <input
                  type="checkbox"
                  checked={details.zirconPremium}
                  onChange={(e) => handleInputChange('zirconPremium', e.target.checked)}
                />
                <span>Zircon premium</span>
              </Label>
              
              <Label className="flex items-center space-x-2 space-x-reverse text-sm">
                <input
                  type="checkbox"
                  checked={details.zirconHtMultilayer}
                  onChange={(e) => handleInputChange('zirconHtMultilayer', e.target.checked)}
                />
                <span>Zircon HT multilayer</span>
              </Label>
              
              <Label className="flex items-center space-x-2 space-x-reverse text-sm">
                <input
                  type="checkbox"
                  checked={details.orthoRetainer}
                  onChange={(e) => handleInputChange('orthoRetainer', e.target.checked)}
                />
                <span>Ortho Retainer</span>
              </Label>
              
              <Label className="flex items-center space-x-2 space-x-reverse text-sm">
                <input
                  type="checkbox"
                  checked={details.nightGuard}
                  onChange={(e) => handleInputChange('nightGuard', e.target.checked)}
                />
                <span>Night Guard</span>
              </Label>
              
              <Label className="flex items-center space-x-2 space-x-reverse text-sm">
                <input
                  type="checkbox"
                  checked={details.postAndCore}
                  onChange={(e) => handleInputChange('postAndCore', e.target.checked)}
                />
                <span>Post and Core</span>
              </Label>
            </div>
              <Label className="flex items-center space-x-2 space-x-reverse text-sm">
                <input
                  type="checkbox"
                  checked={details.eMaxSuprem}
                  onChange={(e) => handleInputChange('eMaxSuprem', e.target.checked)}
                />
                <span>e-max suprem</span>
              </Label>

              <Label className="flex items-center space-x-2 space-x-reverse text-sm">
                <input
                  type="checkbox"
                  checked={details.zirconPrettauAnterior}
                  onChange={(e) => handleInputChange('zirconPrettauAnterior', e.target.checked)}
                />
                <span>Zircon prettau anterior</span>
              </Label>

              <Label className="flex items-center space-x-2 space-x-reverse text-sm">
                <input
                  type="checkbox"
                  checked={details.zirconFacingEMax}
                  onChange={(e) => handleInputChange('zirconFacingEMax', e.target.checked)}
                />
                <span>Zircon facing e_max</span>
              </Label>
          </div>

          {/* Submit Button */}
          <Button 
            onClick={handleSubmit}
            className="w-full h-12 bg-indigo-600 hover:bg-indigo-700 text-white font-semibold"
          >
            إنشاء
          </Button>
        </CardContent>
      </Card>
    </div>
  );
}